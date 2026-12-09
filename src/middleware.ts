import { defineMiddleware } from "astro:middleware";
import { wordpressRedirects } from "./config/wordpress-redirects";
import { legacyRedirect } from "./lib/redirectParams";

export const onRequest = defineMiddleware(async (context, next) => {
	// WWW-редирект читает заголовок host, недоступный при пререндеринге, —
	// поэтому только этот блок закрыт проверкой isPrerendered (иначе Astro пишет
	// warning «Astro.request.headers was used…» на каждой пререндеренной странице).
	if (!context.isPrerendered) {
		const host = context.request.headers.get("host") || "";

		// Редирект с WWW на основной домен (без WWW) - важно для SEO и устранения 404
		if (host.startsWith("www.")) {
			const url = new URL(context.request.url);
			url.hostname = host.replace(/^www\./, "");
			return context.redirect(url.toString(), 301);
		}
	}

	const url = new URL(context.request.url);
	const pathname = url.pathname;

	// Старые адреса WordPress. Раньше их отдавал сам Astro через `redirects`
	// в astro.config, но тот обрубает всё после «?»: проверено на проде —
	// /home-2/?utm_source=google уходил на / уже без меток, и переход с
	// рекламы попадал в аналитику как «прямой заход». Теперь перечень
	// отдаём здесь и переносим рекламные метки (см. lib/redirectParams).
	// Совпадение ищется и для адреса без завершающего слеша. Заметьте: для
	// такого адреса Astro сам отвечает 301 на вариант со слешем ещё до
	// middleware, так что цепочка /legacy -> /legacy/ -> /target/ остаётся
	// из двух переходов; метки при этом сохраняются на обоих.
	// Чтобы этот код вообще получил управление, страница src/pages/404.astro
	// должна рисоваться на лету (prerender = false) — иначе запрос по
	// неизвестному адресу до приложения не доходит. Подробности там же.
	const legacy = legacyRedirect(
		url,
		context.request.method,
		wordpressRedirects,
	);
	if (legacy) {
		return context.redirect(legacy.location, legacy.status);
	}

	// Trailing-slash redirect (for SEO canonical consolidation).
	// EXCEPT for URLs with file extensions (/sitemap.xml, /favicon.svg), the
	// root /, and API endpoints (POST /api/* must reach the handler intact —
	// a 301 turns POST into GET and breaks form submissions).
	// ВАЖНО: этот блок работает для ВСЕХ запросов, включая те, что матчатся на
	// пререндеренный 404 — иначе легаси-URL без слеша отдадут 404 вместо 301.
	// Параметры запроса сохраняются: меняется только путь в разобранном URL.
	const hasExtension = /\.[a-zA-Z0-9]+$/.test(pathname);
	const isApi = pathname.startsWith("/api/");
	// Location — относительный: абсолютный адрес Astro собирал с хостом из
	// своего представления о запросе, и за прокси это был localhost.
	if (!pathname.endsWith("/") && !hasExtension && !isApi) {
		return context.redirect(`${pathname}/${url.search}`, 301);
	}

	const response = await next();

	// Create a new Headers object from the existing ones to ensure mutability
	const headers = new Headers(response.headers);
	// Advanced Content-Security-Policy (CSP)
	const existingCsp = response.headers.get("Content-Security-Policy") || "";
	const scriptHashes = existingCsp.match(/script-src\s*([^;]+)/)?.[1] || "";
	const styleHashes = existingCsp.match(/style-src\s*([^;]+)/)?.[1] || "";

	// frame-src — встроенная карта Google на странице контактов, worker-src —
	// Partytown, который уносит счётчики в отдельный поток. Без этих правил
	// карта и статистика перестают работать. Политика повторена в labels
	// Traefik (docs/infra-checklist.md): здесь она действует только на
	// страницах, которые рисуются на лету, — собранные страницы отдаёт
	// статик-хендлер в обход middleware.
	const csp = `
        default-src 'self';
        script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com ${scriptHashes};
        style-src 'self' 'unsafe-inline' ${styleHashes};
        img-src 'self' data: https:;
        media-src 'self' data: https:;
        font-src 'self' data: https:;
        connect-src 'self' https: wss: https://www.google-analytics.com https://analytics.google.com;
        frame-src 'self' https://www.google.com;
        worker-src 'self' blob:;
        object-src 'none';
        base-uri 'self';
        form-action 'self';
        frame-ancestors 'none';
        upgrade-insecure-requests;
    `
		.replace(/\s+/g, " ")
		.trim();

	headers.set("Content-Security-Policy", csp);

	// Strict-Transport-Security (HSTS)
	headers.set("Strict-Transport-Security", "max-age=31536000");

	// Defend against MIME sniffing
	headers.set("X-Content-Type-Options", "nosniff");

	// Clickjacking protection (legacy fallback for CSP frame-ancestors)
	headers.set("X-Frame-Options", "DENY");

	// Referrer Policy
	headers.set("Referrer-Policy", "strict-origin-when-cross-origin");

	// XSS Protection (Legacy but still useful)
	headers.set("X-XSS-Protection", "1; mode=block");

	// Permissions-Policy (Hardware restrictions)
	headers.set(
		"Permissions-Policy",
		"camera=(), microphone=(), geolocation=(), interest-cohort=()",
	);

	return new Response(response.body, {
		status: response.status,
		statusText: response.statusText,
		headers: headers,
	});
});
