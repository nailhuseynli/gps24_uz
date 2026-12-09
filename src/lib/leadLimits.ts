/**
 * Ограничители приёма заявок.
 *
 * Три разных счётчика, и каждый закрывает свою дыру:
 *
 *   1. Обращения с одного адреса — от перебора: бот, который долбит форму,
 *      упирается в предел, даже если ни одна его заявка не прошла проверку.
 *
 *   2. Принятые заявки с одного адреса — от потока заявок с одной машины.
 *      Счётчик отдельный и считает только доставленные заявки: будь он
 *      один, пятью пустыми запросами можно было бы израсходовать квоту
 *      чужого адреса, и человек за тем же провайдером получил бы отказ на
 *      настоящей заявке. Отметка ставится ПОСЛЕ успешной отправки (markLead):
 *      иначе при лежащем Telegram посетитель после пяти неудач получал
 *      «заявка уже принята», хотя принято ничего не было.
 *
 *   3. Заявки со всего сайта — от потока с множества адресов. Адресов у
 *      нападающего может быть сколько угодно, и первые два счётчика его не
 *      остановят, а заявки уходят в Telegram: поток сообщений ведёт бота к
 *      ограничению со стороны Telegram, и тогда встанут настоящие заявки.
 *      Сверх общего предела заявка в Telegram не идёт, а сохраняется как
 *      недоставленная (см. api/contact.ts) — заявка не потеряна, бот цел.
 *
 * Счётчики живут в памяти процесса: при перезапуске сбрасываются, и при
 * нескольких процессах у каждого свои. Для защиты от потока этого хватает,
 * а внешнего хранилища на сайте нет.
 *
 * Подход взят из сестринского проекта gps.az.
 */

/** Окно, за которое считаются обращения и заявки. */
const WINDOW_MS = 15 * 60 * 1000;
/** Обращений любого рода с одного адреса за окно. */
const MAX_REQUESTS = 60;
/** Доставленных заявок с одного адреса за окно. */
const MAX_LEADS = 5;
/** Заявок в Telegram со всего сайта за окно. */
const MAX_LEADS_TOTAL = 30;
/** Сколько адресов держим под наблюдением (предел памяти). */
const MAX_KEYS = 5000;

type Counter = Map<string, number[]>;
const requestHits: Counter = new Map();
const leadHits: Counter = new Map();
let sentTotal: number[] = [];

/** Свежие отметки адреса: старые за окном отбрасываются. */
function fresh(counter: Counter, key: string, now: number): number[] {
	return (counter.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
}

/** Поставить отметку адресу, не давая памяти расти без предела. */
function record(counter: Counter, key: string, limit: number): void {
	const now = Date.now();
	const hits = fresh(counter, key, now);
	// Хранить отметок больше предела незачем: решение принимается по их
	// числу, а лишние только занимают память.
	if (hits.length > limit) hits.length = limit + 1;
	hits.push(now);
	// Переставляем адрес в конец: при переполнении выбрасываем тех, к кому
	// давно не обращались, а не тех, кого внесли раньше — иначе поток новых
	// адресов сбрасывал бы счётчик уже упёршегося в предел.
	counter.delete(key);
	counter.set(key, hits);

	if (counter.size > MAX_KEYS) {
		for (const [k, v] of counter) {
			if (v.every((t) => now - t > WINDOW_MS)) counter.delete(k);
		}
		while (counter.size > MAX_KEYS) {
			const oldest = counter.keys().next();
			if (oldest.done) break;
			counter.delete(oldest.value);
		}
	}
}

/**
 * Отметить обращение и сказать, превышен ли предел обращений с адреса.
 *
 * Пустой ключ означает «адрес неизвестен»: такие не ограничиваем, иначе все
 * они слились бы в одного посетителя и мешали друг другу.
 */
export function requestTooOften(key: string): boolean {
	if (!key) return false;
	record(requestHits, key, MAX_REQUESTS);
	return fresh(requestHits, key, Date.now()).length > MAX_REQUESTS;
}

/** Исчерпан ли предел доставленных заявок с этого адреса (только проверка). */
export function leadLimitReached(key: string): boolean {
	if (!key) return false;
	return fresh(leadHits, key, Date.now()).length >= MAX_LEADS;
}

/** Отметить доставленную заявку с адреса. Вызывать после успешной отправки. */
export function markLead(key: string): void {
	if (!key) return;
	record(leadHits, key, MAX_LEADS);
}

/** Исчерпан ли общий предел заявок в Telegram. Отметку ставит markSent. */
export function totalQuotaSpent(): boolean {
	const now = Date.now();
	sentTotal = sentTotal.filter((t) => now - t < WINDOW_MS);
	return sentTotal.length >= MAX_LEADS_TOTAL;
}

/** Отметить, что заявка ушла в Telegram. Вызывать после успешной отправки. */
export function markSent(): void {
	sentTotal.push(Date.now());
}

/**
 * Адрес посетителя для счётчиков.
 *
 * Заголовкам от самого посетителя верить нельзя: он может прислать любой
 * X-Forwarded-For, и каждый запрос получал бы чистый счётчик — предел тогда
 * не ограничивает ничего. Верим только тому, что добавил наш прокси
 * (Traefik), — последнему адресу в списке: это тот, кто к прокси
 * подключился. Сайт работает без Cloudflare, поэтому промежуточных
 * заголовков вроде CF-Connecting-IP здесь не разбираем.
 */
export function clientKey(request: Request, clientAddress: string): string {
	const forwarded = request.headers.get("x-forwarded-for");
	const last = forwarded ? forwarded.split(",").pop()?.trim() : "";
	// Убираем обёртку IPv4-в-IPv6 и номер зоны, чтобы один и тот же
	// посетитель не считался двумя разными.
	const raw = (last || clientAddress || "").replace(/%.*$/, "");
	const mapped = /^::ffff:(\d{1,3}(?:\.\d{1,3}){3})$/i.exec(raw);
	return mapped?.[1] ?? raw;
}
