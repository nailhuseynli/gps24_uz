import type { PageKey } from "../i18n/types";

/**
 * Internal-linking map: which services / software / products are most
 * relevant for each industry page. Rendered by RelatedServices.astro
 * as a "related solutions" block at the bottom of every industry page.
 *
 * Keys are the RU industry slugs used in src/data/industries.ts.
 * Values are PageKeys resolvable via getRelativePath()/getPageLabel().
 *
 * Rationale (GSC audit, July 2026): high-value service pages like
 * services_axle_load and services_temperature earn most non-brand
 * clicks but receive few internal links; industries pages are the
 * natural hub to funnel that authority from.
 */
export const industryRelatedLinks: Record<string, PageKey[]> = {
	// ── Строительство и инфраструктура ─────────────────────────
	"grazhdanskoe-stroitelstvo": [
		"services_fuel_sensors",
		"services_engine_hours",
		"services_tilt_sensors",
		"fuel_control",
	],
	"promyshlennoe-stroitelstvo": [
		"services_fuel_sensors",
		"services_engine_hours",
		"services_tilt_sensors",
		"fuel_control",
	],
	"dorozhnoe-stroitelstvo": [
		"services_axle_load",
		"services_fuel_sensors",
		"services_engine_hours",
		"fuel_control",
	],
	"servis-spetstehniki": [
		"software_fleetrun",
		"services_engine_hours",
		"services_can_shina",
		"services_on_site",
	],
	"infrastruktura-zhkkh": [
		"services_fuel_sensors",
		"services_engine_hours",
		"software_fleetrun",
		"gps_monitoring",
	],

	// ── Транспорт и логистика ──────────────────────────────────
	gruzoperevozki: [
		"services_axle_load",
		"services_fuel_sensors",
		"services_international",
		"fuel_control",
	],
	"obshchestvennyy-transport": [
		"software_nimbus",
		"services_video_monitoring",
		"software_eco_driving",
		"video_monitoring",
	],
	"taksi-i-arenda": [
		"services_antifraud",
		"software_eco_driving",
		"services_can_shina",
		"video_monitoring",
	],
	"zheleznodorozhnyy-transport": [
		"services_fuel_sensors",
		"services_temperature",
		"gps_monitoring",
		"services_international",
	],
	"aeroportovaya-tehnika": [
		"services_engine_hours",
		"services_can_shina",
		"software_fleetrun",
		"gps_monitoring",
	],
	elektrotransport: [
		"services_can_shina",
		"software_nimbus",
		"software_fleetrun",
		"gps_monitoring",
	],
	"logisticheskie-operatory": [
		"software_logistics",
		"services_international",
		"services_erp",
		"gps_monitoring",
	],
	"sklady-i-indoor": [
		"software_logistics",
		"services_erp",
		"software_wiatag",
		"video_monitoring",
	],
	"konteynernye-perevozki": [
		"services_international",
		"services_door_sensors",
		"services_temperature",
		"gps_monitoring",
	],
	"kholodovaya-tsep": [
		"services_temperature",
		"services_door_sensors",
		"software_nimbus",
		"video_monitoring",
	],
	"ecommerce-logistika": [
		"software_logistics",
		"software_wiatag",
		"services_erp",
		"gps_monitoring",
	],
	"fmcg-distributsiya": [
		"software_wiatag",
		"software_logistics",
		"services_temperature",
		"services_erp",
	],

	// ── Агро ────────────────────────────────────────────────────
	"selskoe-hozyaystvo": [
		"software_hecterra",
		"services_fuel_sensors",
		"services_engine_hours",
		"fuel_control",
	],
	rasteniyevodstvo: [
		"software_hecterra",
		"services_fuel_sensors",
		"services_tilt_sensors",
		"fuel_control",
	],
	zhivotnovodstvo: [
		"services_temperature",
		"services_fuel_sensors",
		"gps_monitoring",
		"fuel_control",
	],
	agrokholdingi: [
		"software_hecterra",
		"services_axle_load",
		"services_fuel_sensors",
		"services_erp",
	],
	"agro-logistika": [
		"services_axle_load",
		"services_temperature",
		"software_logistics",
		"fuel_control",
	],
	"pererabotka-produkcii": [
		"services_temperature",
		"services_axle_load",
		"services_erp",
		"gps_monitoring",
	],
};

/**
 * Related links for service pages: cross-sell sibling services and
 * the relevant product page. Keys are RU service slugs from
 * src/i18n/content/services.ts.
 */
export const serviceRelatedLinks: Record<string, PageKey[]> = {
	"ustanovka-gps": [
		"gps_monitoring",
		"wialon",
		"services_fuel_sensors",
		"services_can_shina",
	],
	"datchiki-topliva": [
		"fuel_control",
		"software_fuel_management",
		"services_engine_hours",
	],
	"osevaya-nagruzka": [
		"industries_trucking",
		"industries_road_construction",
		"services_can_shina",
	],
	videonablyudenie: [
		"video_monitoring",
		"software_eco_driving",
		"services_door_sensors",
	],
	"datchiki-naklona": [
		"services_engine_hours",
		"industries_civil_construction",
		"gps_monitoring",
	],
	"datchiki-dverey": [
		"services_temperature",
		"industries_cold_chain",
		"video_monitoring",
	],
	"temperaturnyy-monitoring": [
		"industries_cold_chain",
		"industries_fmcg",
		"services_door_sensors",
	],
	motochasy: [
		"software_fleetrun",
		"services_can_shina",
		"industries_machinery_service",
	],
	"erp-integratsiya": [
		"software_logistics",
		"wialon",
		"services_fuel_sensors",
		"gps_monitoring",
	],
	"vyezdnoe-obsluzhivanie": [
		"services_gps_install",
		"software_fleetrun",
		"support",
	],
	"predotvrashchenie-khishcheniy": [
		"fuel_control",
		"services_fuel_sensors",
		"video_monitoring",
	],
	"mezhdunarodnyy-monitoring": [
		"satellite_telecom",
		"industries_container",
		"industries_trucking",
		"gps_monitoring",
	],
	"can-shina": [
		"services_fuel_sensors",
		"software_eco_driving",
		"gps_monitoring",
	],
};

/**
 * Related links for satellite service pages (Azercosmos section).
 * Keys are RU satellite slugs (last segment) from
 * src/i18n/content/satellite.ts. Cross-links sibling satellite pages
 * plus the most relevant regular service / industry pages.
 */
export const satelliteRelatedLinks: Record<string, PageKey[]> = {
	"sputnikovaya-svyaz": [
		"satellite_ground_station",
		"satellite_earth_observation",
		"services_international",
		"gps_monitoring",
	],
	"distancionnoe-zondirovanie": [
		"satellite_telecom",
		"satellite_research",
		"industries_agriculture",
		"software_hecterra",
	],
	"nazemnaya-stanciya": [
		"satellite_telecom",
		"satellite_research",
		"satellite_training",
		"satellite_hub",
	],
	"obuchenie-i-konsalting": [
		"satellite_academy",
		"satellite_research",
		"satellite_telecom",
		"satellite_hub",
	],
	"issledovaniya-i-razrabotki": [
		"satellite_academy",
		"satellite_ground_station",
		"satellite_earth_observation",
		"satellite_hub",
	],
	"space-academy": [
		"satellite_training",
		"satellite_research",
		"satellite_telecom",
		"satellite_hub",
	],
};
