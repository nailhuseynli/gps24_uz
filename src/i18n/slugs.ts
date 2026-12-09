// src/i18n/slugs.ts
import type { Locale, PageKey } from "./types";
import { defaultLocale } from "./types";

/**
 * Полная таблица slug'ов: 59 страниц × 3 языка.
 * undefined = корневая страница (/)
 */
export const routes: Record<PageKey, Record<Locale, string | undefined>> = {
	// ── Основные страницы ──────────────────────────────────────
	home: { ru: undefined, uz: undefined, en: undefined },
	demo: { ru: "demo", uz: "demo", en: "demo" },
	about: { ru: "o-kompanii", uz: "kompaniya-haqida", en: "about" },
	history: { ru: "istoriya", uz: "tarix", en: "history" },
	awards: { ru: "nagrady", uz: "mukofotlar", en: "awards" },
	clients: { ru: "klienty", uz: "mijozlar", en: "clients" },
	reviews: { ru: "otzyvy", uz: "sharhlar", en: "reviews" },
	partners: { ru: "partnery", uz: "hamkorlar", en: "partners" },
	careers: { ru: "vakansii", uz: "vakansiyalar", en: "careers" },
	contacts: { ru: "kontakty", uz: "aloqa", en: "contacts" },
	support: { ru: "podderzhka", uz: "qollab-quvvatlash", en: "support" },
	blog: { ru: "blog", uz: "blog", en: "blog" },
	sitemap: { ru: "karta-sayta", uz: "sayt-xaritasi", en: "sitemap" },
	documents: { ru: "dokumenty", uz: "hujjatlar", en: "documents" },
	privacy: { ru: "konfidentsialnost", uz: "maxfiylik", en: "privacy" },
	terms: {
		ru: "polzovatelskoe-soglashenie",
		uz: "foydalanish-shartlari",
		en: "terms",
	},
	public_offer: {
		ru: "publichnaya-oferta",
		uz: "ommaviy-oferta",
		en: "public-offer",
	},
	blog_taxi_fraud: {
		ru: "blog/skrytaya-zhizn-avtoparka",
		uz: "blog/avtopark-yashirin-hayoti",
		en: "blog/hidden-life-of-fleet",
	},
	blog_gnss_vs_gps: {
		ru: "blog/gnss-protiv-gps",
		uz: "blog/gnss-vs-gps",
		en: "blog/gnss-vs-gps-differences",
	},
	blog_eco_driving: {
		ru: "blog/eco-driving-bezopasnost",
		uz: "blog/eco-driving-xavfsizlik",
		en: "blog/safe-driving-benefits",
	},
	blog_agri: {
		ru: "blog/gps-monitoring-selhoztehniki",
		uz: "blog/qishloq-xojaligi-texnikasi-monitoringi",
		en: "blog/agri-fleet-gps-monitoring",
	},
	blog_tachograph: {
		ru: "blog/tahograf-v-uzbekistane",
		uz: "blog/uzbekistonda-taxograf",
		en: "blog/tachograph-in-uzbekistan",
	},
	blog_special_equipment: {
		ru: "blog/monitoring-spetstehniki",
		uz: "blog/maxsus-texnika-monitoringi",
		en: "blog/heavy-equipment-monitoring",
	},
	blog_azercosmos: {
		ru: "blog/gps24-i-azercosmos",
		uz: "blog/gps24-va-azercosmos",
		en: "blog/gps24-and-azercosmos",
	},

	// ── Продуктовые страницы ───────────────────────────────────
	features: { ru: "funktsional", uz: "imkoniyatlar", en: "features" },
	gps_monitoring: {
		ru: "gps-monitoring",
		uz: "gps-monitoring",
		en: "gps-monitoring",
	},
	fuel_control: {
		ru: "kontrol-topliva",
		uz: "yoqilgi-nazorati",
		en: "fuel-control",
	},
	video_monitoring: {
		ru: "video-monitoring",
		uz: "video-monitoring",
		en: "video-monitoring",
	},

	// ── Спутниковые услуги (Azercosmos) ────────────────────────
	satellite_hub: {
		ru: "sputnikovye-uslugi",
		uz: "suniy-yoldosh-xizmatlari",
		en: "satellite-services",
	},
	satellite_telecom: {
		ru: "sputnikovye-uslugi/sputnikovaya-svyaz",
		uz: "suniy-yoldosh-xizmatlari/telekommunikatsiya",
		en: "satellite-services/telecommunications",
	},
	satellite_earth_observation: {
		ru: "sputnikovye-uslugi/distancionnoe-zondirovanie",
		uz: "suniy-yoldosh-xizmatlari/masofadan-zondlash",
		en: "satellite-services/earth-observation",
	},
	satellite_ground_station: {
		ru: "sputnikovye-uslugi/nazemnaya-stanciya",
		uz: "suniy-yoldosh-xizmatlari/yer-stansiyasi",
		en: "satellite-services/ground-station",
	},
	satellite_training: {
		ru: "sputnikovye-uslugi/obuchenie-i-konsalting",
		uz: "suniy-yoldosh-xizmatlari/oqitish-va-konsalting",
		en: "satellite-services/training-consultancy",
	},
	satellite_research: {
		ru: "sputnikovye-uslugi/issledovaniya-i-razrabotki",
		uz: "suniy-yoldosh-xizmatlari/tadqiqot-va-ishlanmalar",
		en: "satellite-services/research-development",
	},
	satellite_academy: {
		ru: "sputnikovye-uslugi/space-academy",
		uz: "suniy-yoldosh-xizmatlari/space-academy",
		en: "satellite-services/space-academy",
	},

	// ── Услуги ─────────────────────────────────────────────────
	services_hub: { ru: "uslugi", uz: "xizmatlar", en: "services" },
	services_gps_install: {
		ru: "uslugi/ustanovka-gps",
		uz: "xizmatlar/gps-qurilma",
		en: "services/gps-installation",
	},
	services_fuel_sensors: {
		ru: "uslugi/datchiki-topliva",
		uz: "xizmatlar/yoqilgi-datchiklari",
		en: "services/fuel-sensors",
	},
	services_axle_load: {
		ru: "uslugi/osevaya-nagruzka",
		uz: "xizmatlar/oq-yuklamasi",
		en: "services/axle-load",
	},
	services_video_monitoring: {
		ru: "uslugi/videonablyudenie",
		uz: "xizmatlar/videokuzatuv",
		en: "services/video-surveillance",
	},
	services_tilt_sensors: {
		ru: "uslugi/datchiki-naklona",
		uz: "xizmatlar/qiyalik-datchiklari",
		en: "services/tilt-sensors",
	},
	services_door_sensors: {
		ru: "uslugi/datchiki-dverey",
		uz: "xizmatlar/eshik-datchiklari",
		en: "services/door-sensors",
	},
	services_temperature: {
		ru: "uslugi/temperaturnyy-monitoring",
		uz: "xizmatlar/harorat-monitoringi",
		en: "services/temperature-monitoring",
	},
	services_engine_hours: {
		ru: "uslugi/motochasy",
		uz: "xizmatlar/motor-soatlari",
		en: "services/engine-hours",
	},
	services_erp: {
		ru: "uslugi/erp-integratsiya",
		uz: "xizmatlar/erp-integratsiya",
		en: "services/erp-integration",
	},
	services_on_site: {
		ru: "uslugi/vyezdnoe-obsluzhivanie",
		uz: "xizmatlar/chiqib-xizmat",
		en: "services/on-site-service",
	},
	services_antifraud: {
		ru: "uslugi/predotvrashchenie-khishcheniy",
		uz: "xizmatlar/firibgarlikka-qarshi",
		en: "services/antifraud",
	},
	services_international: {
		ru: "uslugi/mezhdunarodnyy-monitoring",
		uz: "xizmatlar/xalqaro-monitoring",
		en: "services/international-monitoring",
	},
	services_can_shina: {
		ru: "uslugi/can-shina",
		uz: "xizmatlar/can-shina",
		en: "services/can-bus",
	},

	// ── Отрасли ────────────────────────────────────────────────
	industries_hub: { ru: "otrasli", uz: "sohalar", en: "industries" },
	industries_civil_construction: {
		ru: "otrasli/grazhdanskoe-stroitelstvo",
		uz: "sohalar/fuqarolik-qurilish",
		en: "industries/civil-construction",
	},
	industries_industrial_construction: {
		ru: "otrasli/promyshlennoe-stroitelstvo",
		uz: "sohalar/sanoat-qurilish",
		en: "industries/industrial-construction",
	},
	industries_road_construction: {
		ru: "otrasli/dorozhnoe-stroitelstvo",
		uz: "sohalar/yol-qurilish",
		en: "industries/road-construction",
	},
	industries_machinery_service: {
		ru: "otrasli/servis-spetstehniki",
		uz: "sohalar/texnika-xizmati",
		en: "industries/machinery-service",
	},
	industries_infrastructure: {
		ru: "otrasli/infrastruktura-zhkkh",
		uz: "sohalar/infratuzilma",
		en: "industries/infrastructure-utilities",
	},
	industries_trucking: {
		ru: "otrasli/gruzoperevozki",
		uz: "sohalar/yuk-tashish",
		en: "industries/trucking",
	},
	industries_public_transport: {
		ru: "otrasli/obshchestvennyy-transport",
		uz: "sohalar/jamoat-transporti",
		en: "industries/public-transport",
	},
	industries_taxi_rent: {
		ru: "otrasli/taksi-i-arenda",
		uz: "sohalar/taksi-va-ijara",
		en: "industries/taxi-rent",
	},
	industries_railway: {
		ru: "otrasli/zheleznodorozhnyy-transport",
		uz: "sohalar/temir-yol",
		en: "industries/railway",
	},
	industries_airport_gse: {
		ru: "otrasli/aeroportovaya-tehnika",
		uz: "sohalar/aeroport-texnikasi",
		en: "industries/airport-gse",
	},
	industries_ev_fleet: {
		ru: "otrasli/elektrotransport",
		uz: "sohalar/elektr-transport",
		en: "industries/ev-fleet",
	},
	industries_logistics: {
		ru: "otrasli/logisticheskie-operatory",
		uz: "sohalar/logistika-operatorlari",
		en: "industries/logistics-providers",
	},
	industries_warehouse: {
		ru: "otrasli/sklady-i-indoor",
		uz: "sohalar/omborxona",
		en: "industries/warehouse-indoor",
	},
	industries_container: {
		ru: "otrasli/konteynernye-perevozki",
		uz: "sohalar/konteyner-tashish",
		en: "industries/container-transport",
	},
	industries_cold_chain: {
		ru: "otrasli/kholodovaya-tsep",
		uz: "sohalar/sovuq-zanjir",
		en: "industries/cold-chain",
	},
	industries_ecommerce: {
		ru: "otrasli/ecommerce-logistika",
		uz: "sohalar/ecommerce-logistika",
		en: "industries/ecommerce-logistics",
	},
	industries_fmcg: {
		ru: "otrasli/fmcg-distributsiya",
		uz: "sohalar/fmcg-tarqatish",
		en: "industries/fmcg-distribution",
	},
	industries_agriculture: {
		ru: "otrasli/selskoe-hozyaystvo",
		uz: "sohalar/qishloq-hujaligi",
		en: "industries/agriculture",
	},
	industries_crop_production: {
		ru: "otrasli/rasteniyevodstvo",
		uz: "sohalar/dehqonchilik",
		en: "industries/crop-production",
	},
	industries_livestock: {
		ru: "otrasli/zhivotnovodstvo",
		uz: "sohalar/chorvachilik",
		en: "industries/livestock",
	},
	industries_agro_holdings: {
		ru: "otrasli/agrokholdingi",
		uz: "sohalar/agroxoldinglar",
		en: "industries/agro-holdings",
	},
	industries_agro_logistics: {
		ru: "otrasli/agro-logistika",
		uz: "sohalar/agro-logistika",
		en: "industries/agro-logistics",
	},
	industries_agro_processing: {
		ru: "otrasli/pererabotka-produkcii",
		uz: "sohalar/mahsulotlarni-qayta-ishlash",
		en: "industries/agro-processing",
	},

	// ── ПО ─────────────────────────────────────────────────────
	software_hub: { ru: "programmy", uz: "dasturlar", en: "software" },
	software_hecterra: {
		ru: "programmy/hecterra",
		uz: "dasturlar/hecterra",
		en: "software/hecterra",
	},
	software_eco_driving: {
		ru: "programmy/eco-driving",
		uz: "dasturlar/eco-driving",
		en: "software/eco-driving",
	},
	software_nimbus: {
		ru: "programmy/nimbus",
		uz: "dasturlar/nimbus",
		en: "software/nimbus",
	},
	software_fleetrun: {
		ru: "programmy/fleetrun",
		uz: "dasturlar/fleetrun",
		en: "software/fleetrun",
	},
	software_fuel_management: {
		ru: "programmy/fuel-management",
		uz: "dasturlar/fuel-management",
		en: "software/fuel-management",
	},
	software_logistics: {
		ru: "programmy/logistics",
		uz: "dasturlar/logistics",
		en: "software/logistics",
	},
	software_wiatag: {
		ru: "programmy/wiatag",
		uz: "dasturlar/wiatag",
		en: "software/wiatag",
	},
	// Посадочная страница платформы Wialon (бренд — один слаг на всех языках)
	wialon: { ru: "wialon", uz: "wialon", en: "wialon" },

	// ── Оборудование ───────────────────────────────────────────
	equipment_hub: { ru: "oborudovanie", uz: "uskunalar", en: "equipment" },
	equipment_teltonika_130: {
		ru: "oborudovanie/teltonika-130",
		uz: "uskunalar/teltonika-130",
		en: "equipment/teltonika-130",
	},
	equipment_teltonika_140: {
		ru: "oborudovanie/teltonika-140",
		uz: "uskunalar/teltonika-140",
		en: "equipment/teltonika-140",
	},
	equipment_teltonika_920: {
		ru: "oborudovanie/teltonika-920",
		uz: "uskunalar/teltonika-920",
		en: "equipment/teltonika-920",
	},
	equipment_queclink_gv50: {
		ru: "oborudovanie/queclink-gv50",
		uz: "uskunalar/queclink-gv50",
		en: "equipment/queclink-gv50",
	},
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
