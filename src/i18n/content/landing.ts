// Какая страница использует какой контент в LandingTemplate.
import type { PageKey } from "../types";
import type { LandingContent, Localized } from "./landing-types";
import { fuelControlContent, gpsMonitoringContent, videoMonitoringContent } from "./solutions";
import { aboutContent, equipmentContent, industriesContent, servicesContent } from "./sections";

export const landingPages = {
	gps_monitoring: gpsMonitoringContent,
	fuel_control: fuelControlContent,
	video_monitoring: videoMonitoringContent,
	services_hub: servicesContent,
	industries_hub: industriesContent,
	equipment_hub: equipmentContent,
	about: aboutContent,
} satisfies Partial<Record<PageKey, Localized<LandingContent>>>;

export type LandingPageKey = keyof typeof landingPages;

export function isLandingPage(key: PageKey): key is LandingPageKey {
	return key in landingPages;
}
