// @ts-check
import { defineConfig } from "astro/config";

import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

import node from "@astrojs/node";
import partytown from "@astrojs/partytown";

// Редиректы со старых адресов здесь НЕ объявлены намеренно: Astro отвечает
// на них в обход middleware и теряет всё после «?», из-за чего пропадали
// рекламные метки. Перечень отдаёт src/middleware.ts — см. комментарий там.

// https://astro.build/config
export default defineConfig({
	site: "https://gps24.uz",
	output: "server",

	// Служебный эндпоинт картинок /_image в боевой сборке не нужен (все
	// картинки собраны заранее), а без заглушки он пересчитывал любую
	// картинку по первому запросу без ограничений — см. src/lib/noImageEndpoint.ts
	image: {
		endpoint: { route: "/_image", entrypoint: "./src/lib/noImageEndpoint.ts" },
	},

	// Без этого Astro за прокси собирает request.url с хостом localhost, и
	// любой абсолютный редирект из middleware уводил на https://localhost/…
	security: {
		allowedDomains: [{ hostname: "gps24.uz" }, { hostname: "www.gps24.uz" }],
	},
	trailingSlash: "always",
	prefetch: true,

	/* experimental: {
	csp: true
  }, */

	i18n: {
		defaultLocale: "ru",
		locales: ["ru", "uz"],
		routing: {
			prefixDefaultLocale: false,
			redirectToDefaultLocale: false,
		},
	},

	vite: {
		plugins: [tailwindcss()],
	},

	build: {
		inlineStylesheets: "auto",
	},

	integrations: [
		sitemap(),
		partytown({
			config: {
				forward: ["dataLayer.push"],
				// @ts-ignore
				get: (opts) => {
					if (
						opts.name === "attributionReporting" ||
						opts.name === "sharedStorage"
					) {
						return undefined;
					}
					return opts.continue;
				},
			},
		}),
	],

	adapter: node({
		mode: "standalone",
	}),
});
