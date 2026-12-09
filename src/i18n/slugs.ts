// src/i18n/slugs.ts
import type { Locale, PageKey } from "./types";
import { defaultLocale } from "./types";

/**
 * Таблица адресов: 11 страниц. undefined = корневая страница (/).
 * Английские адреса остаются в таблице для типов, но не собираются
 * (локали — в types.ts).
 */
export const routes: Record<PageKey, Record<Locale, string | undefined>> = {
	home: { ru: undefined, uz: undefined, en: undefined },
	about: { ru: "o-kompanii", uz: "kompaniya-haqida", en: "about" },
	contacts: { ru: "kontakty", uz: "aloqa", en: "contacts" },
	privacy: { ru: "konfidentsialnost", uz: "maxfiylik", en: "privacy" },
	sitemap: { ru: "karta-sayta", uz: "sayt-xaritasi", en: "sitemap" },

	gps_monitoring: { ru: "gps-monitoring", uz: "gps-monitoring", en: "gps-monitoring" },
	fuel_control: { ru: "kontrol-topliva", uz: "yoqilgi-nazorati", en: "fuel-control" },
	video_monitoring: { ru: "video-monitoring", uz: "video-monitoring", en: "video-monitoring" },

	services_hub: { ru: "uslugi", uz: "xizmatlar", en: "services" },
	industries_hub: { ru: "otrasli", uz: "sohalar", en: "industries" },
	equipment_hub: { ru: "oborudovanie", uz: "uskunalar", en: "equipment" },
};

/**
 * Получить относительный URL для страницы на конкретном языке.
 * Всегда возвращает путь с завершающим слешем, чтобы соответствовать
 * `trailingSlash: "always"` из astro.config.mjs (иначе внутренние ссылки
 * попадают под 301 slash-редирект и засоряют Internal Redirects).
 *
 * @example
 *   getRelativePath('services_hub', 'ru')  → '/uslugi/'
 *   getRelativePath('services_hub', 'uz')  → '/uz/xizmatlar/'
 *   getRelativePath('home', 'en')          → '/en/'
 *   getRelativePath('home', 'ru')          → '/'
 */
export function getRelativePath(key: PageKey, lang: Locale): string {
	const slug = routes[key]?.[lang];
	const prefix = lang === defaultLocale ? "" : `/${lang}`;

	if (slug === undefined || slug === "") {
		return prefix ? `${prefix}/` : "/";
	}

	return `${prefix}/${slug}/`;
}

/**
 * Получить абсолютный URL (с доменом) для hreflang.
 */
export function getAbsoluteUrl(key: PageKey, lang: Locale): string {
	const path = getRelativePath(key, lang);
	// Добавляем финальный слеш для соответствия старым URL (WordPress) и каноническим ссылкам
	const withSlash = path.endsWith("/") ? path : `${path}/`;
	return `https://gps24.uz${withSlash}`;
}

/**
 * Найти PageKey по текущему URL slug и языку.
 * Используется для определения hreflang-альтернатив и переключателя языков.
 *
 * @example
 *   getPageKeyBySlug('uslugi/ustanovka-gps', 'ru')  → 'services_gps_install'
 *   getPageKeyBySlug('xizmatlar/gps-qurilma', 'uz') → 'services_gps_install'
 *   getPageKeyBySlug('', 'ru')                       → 'home'
 */
export function getPageKeyBySlug(
	slug: string,
	lang: Locale,
): PageKey | undefined {
	const cleanSlug = slug.replace(/^\/|\/$/g, "");

	for (const [key, paths] of Object.entries(routes)) {
		const routeSlug = paths[lang as keyof typeof paths];
		if (
			routeSlug === cleanSlug ||
			(cleanSlug === "" && routeSlug === undefined)
		) {
			return key as PageKey;
		}
	}
	return undefined;
}

/**
 * Получить все hreflang-альтернативы для данной страницы.
 * Включает x-default (= RU).
 */
export function getHreflangAlternates(
	pageKey: PageKey,
): Array<{ hreflang: string; href: string }> {
	return [
		{ hreflang: "ru", href: getAbsoluteUrl(pageKey, "ru") },
		{ hreflang: "uz", href: getAbsoluteUrl(pageKey, "uz") },
		{ hreflang: "x-default", href: getAbsoluteUrl(pageKey, "ru") },
	];
}

/**
 * Генерирует хлебные крошки для данного PageKey и языка.
 * Возвращает массив [{label, href}] от «Главная» до текущей страницы.
 */
export function getBreadcrumbs(
	pageKey: PageKey,
	lang: Locale,
	labels: Record<string, string>,
): Array<{ label: string; href: string }> {
	const slug = routes[pageKey]?.[lang];
	if (slug === undefined) {
		// Главная — нет крошек
		return [
			{
				label: labels["home"] || "Главная",
				href: getRelativePath("home", lang),
			},
		];
	}

	const crumbs: Array<{ label: string; href: string }> = [
		{ label: labels["home"] || "Главная", href: getRelativePath("home", lang) },
	];

	// Определяем родительский хаб по slug
	const parts = slug.split("/");
	if (parts.length > 1) {
		// Это вложенная страница (например uslugi/ustanovka-gps)
		// Ищем хаб-родитель
		const parentSlug = parts[0]!;
		for (const [key, paths] of Object.entries(routes)) {
			if (paths[lang as keyof typeof paths] === parentSlug) {
				crumbs.push({
					label: (labels as any)[key] || parentSlug,
					href: getRelativePath(key as PageKey, lang),
				});
				break;
			}
		}
	}

	// Текущая страница (без ссылки — последняя крошка)
	crumbs.push({
		label: labels[pageKey] || slug,
		href: getRelativePath(pageKey, lang),
	});

	return crumbs;
}
