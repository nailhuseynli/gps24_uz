/**
 * Перенос рекламных меток при перенаправлении со старых адресов.
 *
 * Редирект по умолчанию теряет всё, что стоит после знака вопроса. Для
 * рекламы это прямая потеря: объявление ведёт на старый адрес с меткой
 * клика, посетитель попадает на новую страницу уже без неё, и переход не
 * засчитывается кампании — в отчётах он выглядит как «прямой заход».
 *
 * Переносим только метки из списка, а не весь хвост запроса. Старый сайт на
 * WordPress принимал и собственные параметры (`?p=`, `?page_id=`); на новых
 * страницах они ничего не значат и лишь плодили бы копии одной страницы под
 * разными адресами.
 *
 * Решение взято из сестринского проекта gps.az, где эта же потеря меток была
 * обнаружена и исправлена.
 */
const TRACKING_PARAM_RE =
	/^(utm_[a-z0-9_]+|gclid|gbraid|wbraid|gad_source|gad_campaignid|dclid|fbclid|msclkid|yclid|ttclid|srsltid|_gl)$/i;

/**
 * Возвращает адрес перенаправления с перенесёнными метками либо null, если
 * переносить нечего: меток в запросе нет или цель ведёт на чужой домен —
 * туда метки отдавать не нужно.
 */
export function withTrackingParams(
	location: string,
	requestUrl: URL,
): string | null {
	if (!location.startsWith("/") || location.startsWith("//")) return null;

	const kept = new URLSearchParams();
	for (const [key, value] of requestUrl.searchParams) {
		if (TRACKING_PARAM_RE.test(key)) kept.append(key, value);
	}
	const query = kept.toString();
	if (!query) return null;

	const hashAt = location.indexOf("#");
	const base = hashAt === -1 ? location : location.slice(0, hashAt);
	const hash = hashAt === -1 ? "" : location.slice(hashAt);
	return `${base}${base.includes("?") ? "&" : "?"}${query}${hash}`;
}

/**
 * Ответ на запрос по старому адресу: куда вести и с каким кодом.
 *
 * Возвращает null, если адрес не из перечня старых. Для GET и HEAD — 301,
 * для остальных методов — 308, чтобы метод и тело запроса не менялись: так
 * же отвечал встроенный механизм редиректов Astro, который это заменяет.
 */
export function legacyRedirect(
	requestUrl: URL,
	method: string,
	table: Record<string, string>,
): { status: 301 | 308; location: string } | null {
	const pathname = requestUrl.pathname;
	const target = Object.hasOwn(table, pathname)
		? table[pathname]
		: Object.hasOwn(table, `${pathname}/`)
			? table[`${pathname}/`]
			: undefined;
	if (!target) return null;

	const location = encodeURI(target);
	const status = method === "GET" || method === "HEAD" ? 301 : 308;
	return {
		status,
		location: withTrackingParams(location, requestUrl) ?? location,
	};
}
