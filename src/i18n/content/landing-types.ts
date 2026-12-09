// Схема посадочных страниц GPS24: решения (GPS-мониторинг, топливо,
// видео), разделы (услуги, отрасли, оборудование) и «О компании».
// Шаблон — components/templates/LandingTemplate.astro.
import type { Locale, PageKey } from "../types";

/** Иконки, которые понимает шаблон (сопоставлены с lucide-astro). */
export type IconName =
	| "map"
	| "route"
	| "geofence"
	| "gauge"
	| "bell"
	| "report"
	| "phone"
	| "fuel"
	| "droplet"
	| "alert"
	| "chart"
	| "card"
	| "cpu"
	| "video"
	| "archive"
	| "eye"
	| "shield"
	| "package"
	| "bus"
	| "truck"
	| "crane"
	| "car"
	| "store"
	| "wheat"
	| "wrench"
	| "settings"
	| "headset"
	| "thermometer"
	| "lock"
	| "users"
	| "target"
	| "handshake";

export type Tone = "light" | "gray" | "dark";

export interface CardsBlock {
	type: "cards";
	id?: string;
	eyebrow?: string;
	title: string;
	lead?: string;
	tone?: Tone;
	columns?: 2 | 3;
	items: { icon: IconName; title: string; text: string }[];
}

export interface StepsBlock {
	type: "steps";
	eyebrow?: string;
	title: string;
	lead?: string;
	tone?: Tone;
	items: { title: string; text: string }[];
}

export interface SplitBlock {
	type: "split";
	eyebrow?: string;
	title: string;
	text: string[];
	bullets: string[];
	tone?: Tone;
	/** Схема справа: дашборд, график топлива или сетка камер. */
	visual: "dashboard" | "fuel" | "video";
	link?: { label: string; page: PageKey };
}

export interface CatalogBlock {
	type: "catalog";
	eyebrow?: string;
	title: string;
	lead?: string;
	tone?: Tone;
	items: {
		/** Якорь для ссылок вида /otrasli/#taxi. */
		id: string;
		icon: IconName;
		title: string;
		text: string;
		bullets: string[];
		link?: { label: string; page: PageKey };
	}[];
}

export interface DevicesBlock {
	type: "devices";
	eyebrow?: string;
	title: string;
	lead?: string;
	tone?: Tone;
	items: {
		id: string;
		image: "fmc920" | "fmb140" | "fmc130" | "gv50";
		name: string;
		tag: string;
		text: string;
		specs: string[];
	}[];
	note?: string;
}

export type Block =
	| CardsBlock
	| StepsBlock
	| SplitBlock
	| CatalogBlock
	| DevicesBlock;

export interface LandingContent {
	meta: { title: string; description: string };
	hero: {
		eyebrow: string;
		title: string;
		lead: string;
		points: string[];
		cta: string;
		secondary?: { label: string; page: PageKey };
	};
	blocks: Block[];
	faq?: { title?: string; items: { question: string; answer: string }[] };
	cta: { tag: string; title: string; desc: string };
}

export type SiteLocale = Exclude<Locale, "en">;
export type Localized<T> = Record<SiteLocale, T>;

/** Английская версия не собирается; на всякий случай отдаём русскую. */
export function pick<T>(data: Localized<T>, lang: Locale): T {
	return lang === "uz" ? data.uz : data.ru;
}
