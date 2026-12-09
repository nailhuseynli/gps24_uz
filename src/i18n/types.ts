// src/i18n/types.ts

export type Locale = "ru" | "uz" | "en";

export const locales: Locale[] = ["ru", "uz"];
export const defaultLocale: Locale = "ru";

export type PageKey =
	// Основные
	| "home"
	| "about"
	| "contacts"
	| "privacy"
	| "sitemap"
	// Решения
	| "gps_monitoring"
	| "fuel_control"
	| "video_monitoring"
	// Разделы
	| "services_hub"
	| "industries_hub"
	| "equipment_hub";
