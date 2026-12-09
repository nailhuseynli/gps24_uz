import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { wordpressRedirects } from "../src/config/wordpress-redirects";
import { getRelativePath, routes } from "../src/i18n/slugs";
import { locales } from "../src/i18n/types";
import type { PageKey } from "../src/i18n/types";

const keys = Object.keys(routes) as PageKey[];
const allPaths = new Set(
	keys.flatMap((key) => locales.map((lang) => getRelativePath(key, lang))),
);

describe("целостность маршрутов", () => {
	it("у каждой страницы есть адрес на всех трёх языках", () => {
		for (const key of keys) {
			for (const lang of locales) {
				expect(getRelativePath(key, lang), `${key}/${lang}`).toMatch(
					/^\/.*\/$|^\/$/,
				);
			}
		}
	});

	it("слаги только ASCII и без пробелов — иначе ломаются ссылки и hreflang", () => {
		for (const key of keys) {
			for (const lang of locales) {
				const slug = routes[key][lang];
				if (slug) expect(slug, `${key}/${lang}`).toMatch(/^[a-z0-9\-/]+$/);
			}
		}
	});

	it("адреса не повторяются между страницами", () => {
		const seen = new Map<string, string>();
		for (const key of keys) {
			for (const lang of locales) {
				const path = getRelativePath(key, lang);
				expect(seen.has(path), `${path}: ${seen.get(path)} и ${key}`).toBe(
					false,
				);
				seen.set(path, key);
			}
		}
	});
});

describe("редиректы со старых адресов", () => {
	it("каждая цель — существующая страница сайта", () => {
		for (const [from, to] of Object.entries(wordpressRedirects)) {
			expect(allPaths.has(to), `${from} → ${to}`).toBe(true);
		}
	});

	it("старые адреса не совпадают с настоящими страницами", () => {
		for (const from of Object.keys(wordpressRedirects)) {
			expect(allPaths.has(from), from).toBe(false);
		}
	});

	// Скрытая зависимость: middleware с таблицей редиректов получает запрос
	// по неизвестному адресу только если 404 рисуется на лету. При
	// prerender = true сборка проходит, а 92 старых адреса молча отдают 404.
	it("страница 404 рисуется на лету (prerender = false)", () => {
		const src = readFileSync(
			new URL("../src/pages/404.astro", import.meta.url),
			"utf8",
		);
		expect(src).toMatch(/export const prerender = false;/);
	});

	it("редиректы не объявлены в astro.config — там теряются рекламные метки", () => {
		const cfg = readFileSync(
			new URL("../astro.config.mjs", import.meta.url),
			"utf8",
		);
		expect(cfg).not.toMatch(/^\s*redirects\s*:/m);
	});
});
