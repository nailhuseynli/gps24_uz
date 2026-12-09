import type { APIRoute } from "astro";
import { appendFile, mkdir } from "node:fs/promises";
import { dirname } from "node:path";
// Счётчики обращений и заявок — в src/lib/leadLimits.ts, там же объяснено,
// зачем их три и почему адрес берётся именно так.
import {
	clientKey,
	requestTooOften,
	leadLimitReached,
	markLead,
	totalQuotaSpent,
	markSent,
} from "../../lib/leadLimits";

export const prerender = false;

/**
 * Предел размера тела запроса. Заявка — это имя, телефон, почта и короткое
 * сообщение: в 16 КБ укладывается с запасом. Без предела сервер целиком
 * разбирал JSON любого размера (проверено на 50 МБ) — лишняя память и CPU
 * по первому желанию любого, кто знает адрес.
 */
const MAX_BODY_BYTES = 16 * 1024;

/** Сколько ждём ответ Telegram, прежде чем сохранить заявку как недоставленную. */
const TELEGRAM_TIMEOUT_MS = 8000;

/**
 * Быстрее человек форму не заполнит: имя, телефон и отправка занимают
 * несколько секунд. Робот-автозаполнитель отправляет мгновенно. Время
 * присылает скрипт формы (fillMs), подход взят из gps.az.
 */
const MIN_FILL_MS = 2500;

/**
 * Куда складывать заявки, которые не удалось доставить в Telegram. Файл на
 * томе переживает перезапуск контейнера; журнал (stdout) — страховка на
 * случай, если и файл недоступен.
 */
const FALLBACK_FILE =
	process.env.LEADS_FALLBACK_FILE || "./data/undelivered-leads.jsonl";

/** Ответ JSON с кодом ошибки: по коду клиент показывает текст на своём языке. */
function json(status: number, body: Record<string, unknown>): Response {
	return new Response(JSON.stringify(body), {
		status,
		headers: { "Content-Type": "application/json" },
	});
}

function fail(status: number, code: string, error: string): Response {
	return json(status, { error, code });
}

/**
 * Приводим поле к безопасной строке: не-строки (число, объект, массив) —
 * в пустую строку, а не в исключение; управляющие символы и переводы
 * строк вырезаем, чтобы одной заявкой нельзя было подделать строки другой
 * в сообщении Telegram (в тексте сообщения переводы строк оставляем).
 */
function sanitizeInput(
	value: unknown,
	maxLength: number,
	keepNewlines = false,
): string {
	if (typeof value !== "string") return "";
	const controls = keepNewlines
		? /[\u0000-\u0009\u000B-\u001F\u007F]/g
		: /[\u0000-\u001F\u007F]/g;
	return value
		.replace(controls, " ")
		.replace(/[<>]/g, "")
		.trim()
		.substring(0, maxLength);
}

// Only allow submissions whose Origin (or, failing that, Referer) points at
// our own domain. Blocks naive cross-site POSTs to this endpoint.
function isTrustedOrigin(request: Request, siteUrl: URL): boolean {
	const origin = request.headers.get("origin");
	const referer = request.headers.get("referer");

	const candidate = origin || referer;
	// Браузер со страницы сайта присылает Origin всегда. Без Origin и Referer
	// приходят только скрипты, которые бьют в адрес напрямую, — их не пускаем.
	if (!candidate) return false;

	try {
		const candidateUrl = new URL(candidate);
		return candidateUrl.host === siteUrl.host;
	} catch {
		return false;
	}
}

// Loose but useful phone validation: digits, spaces and + ( ) - only,
// with enough digits to be a real phone number.
const PHONE_ALLOWED_CHARS = /^[0-9+()\-\s]+$/;
const EMAIL_FORMAT = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ValidationResult {
	valid: boolean;
	code?: string;
	error?: string;
}

function validateFields(
	name: string,
	phone: string,
	email: string,
	message: string,
): ValidationResult {
	if (!name) {
		return {
			valid: false,
			code: "name_required",
			error: "Пожалуйста, укажите имя.",
		};
	}
	if (name.length > 100) {
		return {
			valid: false,
			code: "name_too_long",
			error: "Имя слишком длинное.",
		};
	}

	if (!phone) {
		return {
			valid: false,
			code: "phone_required",
			error: "Пожалуйста, укажите номер телефона.",
		};
	}
	if (!PHONE_ALLOWED_CHARS.test(phone)) {
		return {
			valid: false,
			code: "phone_invalid",
			error: "Номер телефона содержит недопустимые символы.",
		};
	}
	const phoneDigits = phone.replace(/\D/g, "");
	if (phoneDigits.length < 7 || phoneDigits.length > 15) {
		return {
			valid: false,
			code: "phone_invalid",
			error: "Укажите корректный номер телефона.",
		};
	}

	if (email && !EMAIL_FORMAT.test(email)) {
		return {
			valid: false,
			code: "email_invalid",
			error: "Укажите корректный email.",
		};
	}

	if (message.length > 1500) {
		return {
			valid: false,
			code: "message_too_long",
			error: "Сообщение слишком длинное.",
		};
	}

	return { valid: true };
}

interface Lead {
	name: string;
	phone: string;
	email: string;
	message: string;
	source: string;
	url: string;
}

/** Телефон для обычного журнала: видны только последние 4 цифры. */
function maskPhone(phone: string): string {
	const digits = phone.replace(/\D/g, "");
	return digits.length > 4 ? `…${digits.slice(-4)}` : "…";
}

/**
 * Заявка, которую не удалось доставить. Это единственное место, где
 * персональные данные пишутся в журнал целиком — иначе заявка пропадёт:
 * другого хранилища у сайта нет. Файл на томе — основной способ, журнал
 * Coolify — страховка.
 */
async function saveUndelivered(lead: Lead, reason: string): Promise<void> {
	const line = JSON.stringify({
		ts: new Date().toISOString(),
		reason,
		...lead,
	});
	console.error(`[LEAD NOT DELIVERED] причина: ${reason}\n${line}`);
	try {
		await mkdir(dirname(FALLBACK_FILE), { recursive: true });
		await appendFile(FALLBACK_FILE, line + "\n", "utf8");
	} catch (e) {
		console.error(
			`[LEAD NOT DELIVERED] не удалось записать ${FALLBACK_FILE}:`,
			e instanceof Error ? e.message : e,
		);
	}
}

// Escape Telegram HTML special characters before sending - the values are
// user-controlled free text. Сообщение отправляется с parse_mode HTML,
// поэтому экранированные символы в чате видны как обычные.
const escapeForTelegram = (value: string) =>
	value.replace(
		/[<>&]/g,
		(ch) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;" })[ch] as string,
	);

function formatTelegramText(lead: Lead): string {
	return (
		`GPS24.UZ\n\n` +
		`🔥 Новая заявка с сайта!\n\n` +
		`👤 Имя: ${escapeForTelegram(lead.name)}\n` +
		`📞 Телефон: ${escapeForTelegram(lead.phone)}\n` +
		`✉️ Email: ${escapeForTelegram(lead.email || "Не указан")}\n` +
		`📝 Сообщение: ${escapeForTelegram(lead.message || "Без сообщения")}\n\n` +
		`📍 Источник: ${escapeForTelegram(lead.source)}\n` +
		`🔗 Ссылка: ${escapeForTelegram(lead.url)}`
	);
}

/**
 * Отправка в Telegram. Возвращает null при успехе, иначе — причину отказа.
 * Любой отказ (таймаут, сеть, не-2xx, не-JSON) обрабатывается одинаково:
 * заявку сохраняем как недоставленную, посетителю отвечаем «принято».
 */
async function sendToTelegram(
	token: string,
	chatId: string,
	text: string,
): Promise<string | null> {
	try {
		const response = await fetch(
			`https://api.telegram.org/bot${token}/sendMessage`,
			{
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ chat_id: chatId, text, parse_mode: "HTML" }),
				signal: AbortSignal.timeout(TELEGRAM_TIMEOUT_MS),
			},
		);
		if (!response.ok) {
			const detail = await response.text().catch(() => "");
			console.error(
				"[Telegram API Error]",
				response.status,
				detail.slice(0, 300),
			);
			return `telegram_${response.status}`;
		}
		return null;
	} catch (e) {
		const reason =
			e instanceof Error && e.name === "TimeoutError"
				? "telegram_timeout"
				: "telegram_unreachable";
		console.error(
			"[Telegram API Error]",
			reason,
			e instanceof Error ? e.message : e,
		);
		return reason;
	}
}

export const POST: APIRoute = async ({ request, clientAddress, site, url }) => {
	try {
		// 0. Origin check
		const siteUrl = site ?? url;
		if (!isTrustedOrigin(request, siteUrl)) {
			console.warn(
				"[Origin Rejected]",
				request.headers.get("origin") || request.headers.get("referer"),
			);
			return fail(403, "origin_rejected", "Недопустимый источник запроса.");
		}

		// 1. Частота обращений с одного адреса
		const ip = clientKey(request, clientAddress);
		if (requestTooOften(ip)) {
			console.warn(`[Rate Limit Exceeded] IP: ${ip}`);
			return fail(
				429,
				"rate_limited",
				"Слишком много попыток. Пожалуйста, подождите.",
			);
		}

		// 2. Предел размера тела — до разбора JSON
		const declared = Number(request.headers.get("content-length") || 0);
		if (declared > MAX_BODY_BYTES) {
			return fail(413, "payload_too_large", "Слишком большой запрос.");
		}
		const rawBody = await request.text();
		if (rawBody.length > MAX_BODY_BYTES) {
			return fail(413, "payload_too_large", "Слишком большой запрос.");
		}

		let data: Record<string, unknown>;
		try {
			const parsed: unknown = JSON.parse(rawBody);
			if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
				throw new Error("not an object");
			}
			data = parsed as Record<string, unknown>;
		} catch {
			return fail(400, "invalid_json", "Invalid JSON payload");
		}

		// 3. Honeypot check
		// If a bot filled out the hidden websiteUrl field, silently return success
		if (data.websiteUrl) {
			console.log(`[Honeypot Triggered] IP: ${ip}`);
			return json(200, { success: true });
		}

		// 3b. Время заполнения формы. Нет отметки — значит, запрос пришёл не
		// из нашей формы (или со страницы, открытой до этой правки: тогда
		// человек обновит страницу по подсказке и отправит снова).
		const fillMs = Number(data.fillMs);
		if (!Number.isFinite(fillMs) || fillMs < MIN_FILL_MS) {
			console.warn(
				`[Form Check Failed] IP: ${ip}, fillMs: ${String(data.fillMs ?? "нет")}`,
			);
			return fail(400, "form_check", "Форма отправлена слишком быстро.");
		}

		// 4. Input Sanitization
		const lead: Lead = {
			name: sanitizeInput(data.name, 100),
			phone: sanitizeInput(data.phone, 50),
			email: sanitizeInput(data.email, 100),
			message: sanitizeInput(data.message, 1500, true),
			source: sanitizeInput(data.source, 200),
			url: sanitizeInput(data.url, 500),
		};

		// 5. Server-side validation (defense in depth against direct POSTs
		// that bypass the browser form's own `required`/type checks)
		const validation = validateFields(
			lead.name,
			lead.phone,
			lead.email,
			lead.message,
		);
		if (!validation.valid) {
			return fail(400, validation.code!, validation.error!);
		}

		// 6. Предел доставленных заявок с одного адреса. Проверяется только
		// здесь, после проверки полей, и считает только доставленные заявки:
		// неудачные попытки квоту не расходуют.
		if (leadLimitReached(ip)) {
			console.warn(`[Lead Limit Exceeded] IP: ${ip}`);
			return fail(
				429,
				"lead_limit",
				"Заявка уже принята. Мы свяжемся с вами — или позвоните +998 93 550 24 24.",
			);
		}

		const token =
			import.meta.env.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN;
		const chatId =
			import.meta.env.TELEGRAM_CHAT_ID || process.env.TELEGRAM_CHAT_ID;

		// С этого места заявка принята: что бы ни случилось дальше, посетитель
		// получает «принято», а заявка либо уходит в Telegram, либо сохраняется
		// как недоставленная. Посетитель ни при чём, когда у нас не настроен
		// токен или лежит Telegram.
		const accepted = () => json(200, { success: true });

		if (!token || !chatId) {
			console.error("[Config Error] Missing Telegram credentials");
			await saveUndelivered(lead, "missing_telegram_config");
			return accepted();
		}

		// 7. Общий предел заявок со всего сайта. Сверх него в Telegram не
		// отправляем — поток сообщений привёл бы к ограничению бота со
		// стороны Telegram, и встали бы настоящие заявки.
		if (totalQuotaSpent()) {
			await saveUndelivered(lead, "total_quota_spent");
			return accepted();
		}

		const failure = await sendToTelegram(
			token,
			chatId,
			formatTelegramText(lead),
		);
		if (failure) {
			await saveUndelivered(lead, failure);
			return accepted();
		}

		markSent();
		markLead(ip);
		console.log(
			`[Lead Delivered] IP: ${ip}, phone: ${maskPhone(lead.phone)}, source: ${lead.source}`,
		);
		return accepted();
	} catch (error) {
		// Error Masking: подробности — в журнал, клиенту общий текст
		console.error("[API Catch Error]:", error);
		return fail(500, "server_error", "Внутренняя ошибка сервера");
	}
};
