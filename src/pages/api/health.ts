import type { APIRoute } from "astro";
import { access, constants, mkdir } from "node:fs/promises";
import { dirname } from "node:path";

export const prerender = false;

/**
 * Проверка здоровья для Coolify/Traefik.
 *
 * Раньше healthcheck дёргал главную: она собрана заранее и отдаётся даже
 * тогда, когда приложение не может принять ни одной заявки — например, без
 * токена Telegram. Здесь отвечаем 503, если не настроен приём заявок, чтобы
 * сломанный контейнер не считался здоровым. Значения секретов не раскрываем.
 *
 * Отдельно сообщаем, доступна ли на запись папка для недоставленных заявок
 * (том /app/data): права на именованном томе иногда остаются у root, и тогда
 * файл молча не пишется. На код ответа это не влияет — заявки в таком случае
 * всё равно попадают в журнал, — но в теле ответа это видно сразу.
 */
const FALLBACK_FILE =
	process.env.LEADS_FALLBACK_FILE || "./data/undelivered-leads.jsonl";

async function fallbackWritable(): Promise<boolean> {
	try {
		const dir = dirname(FALLBACK_FILE);
		await mkdir(dir, { recursive: true });
		await access(dir, constants.W_OK);
		return true;
	} catch {
		return false;
	}
}

export const GET: APIRoute = async () => {
	const telegramConfigured = Boolean(
		(import.meta.env.TELEGRAM_BOT_TOKEN || process.env.TELEGRAM_BOT_TOKEN) &&
		(import.meta.env.TELEGRAM_CHAT_ID || process.env.TELEGRAM_CHAT_ID),
	);
	const body = {
		status: telegramConfigured ? "ok" : "degraded",
		leads: telegramConfigured ? "telegram" : "fallback-only",
		fallback_writable: await fallbackWritable(),
		uptime: Math.round(process.uptime()),
	};
	return new Response(JSON.stringify(body), {
		status: telegramConfigured ? 200 : 503,
		headers: {
			"Content-Type": "application/json",
			"Cache-Control": "no-store",
		},
	});
};
