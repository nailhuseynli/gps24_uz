import { softwareContent1 } from "./software_part1";
import { softwareContent2 } from "./software_part2";
import type { Locale } from "../types";

import nimbus_hero from "../../assets/images/pages/software/nimbus_hero.jpg";
import nimbus_extra_1 from "../../assets/images/pages/software/nimbus_extra_1.jpg";
import nimbus_tool_routes from "../../assets/images/pages/software/nimbus_tool_routes.jpg";
import nimbus_tool_dispatcher from "../../assets/images/pages/software/nimbus_tool_dispatcher.jpg";
import nimbus_tool_flow from "../../assets/images/pages/software/nimbus_tool_flow.jpg";
import nimbus_extra_2 from "../../assets/images/pages/software/nimbus_extra_2.jpg";
import nimbus_extra_3 from "../../assets/images/pages/software/nimbus_extra_3.jpg";
import nimbus_extra_4 from "../../assets/images/pages/software/nimbus_extra_4.jpg";

import hecterra_hero from "../../assets/images/pages/software/hecterra_hero.jpg";
import hecterra_extra_1 from "../../assets/images/pages/software/hecterra_extra_1.jpg";
import hecterra_tool_fields from "../../assets/images/pages/software/hecterra_tool_fields.jpg";
import hecterra_tool_work from "../../assets/images/pages/software/hecterra_tool_work.jpg";
import hecterra_tool_tech from "../../assets/images/pages/software/hecterra_tool_tech.jpg";
import hecterra_extra_2 from "../../assets/images/pages/software/hecterra_extra_2.jpg";
import hecterra_extra_3 from "../../assets/images/pages/software/hecterra_extra_3.jpg";
import hecterra_extra_4 from "../../assets/images/pages/software/hecterra_extra_4.jpg";

import eco_driving_hero from "../../assets/images/pages/software/eco_driving_hero.jpg";
import eco_driving_extra_1 from "../../assets/images/pages/software/eco_driving_extra_1.jpg";
import eco_driving_tool_scoring from "../../assets/images/pages/software/eco_driving_tool_scoring.jpg";
import eco_driving_tool_details from "../../assets/images/pages/software/eco_driving_tool_details.jpg";
import eco_driving_tool_profiles from "../../assets/images/pages/software/eco_driving_tool_profiles.jpg";
import eco_driving_extra_2 from "../../assets/images/pages/software/eco_driving_extra_2.jpg";
import eco_driving_extra_3 from "../../assets/images/pages/software/eco_driving_extra_3.jpg";
import eco_driving_extra_4 from "../../assets/images/pages/software/eco_driving_extra_4.jpg";

import fleetrun_hero from "../../assets/images/pages/software/fleetrun_hero.jpg";
import fleetrun_extra_1 from "../../assets/images/pages/software/fleetrun_extra_1.jpg";
import fleetrun_tool_intervals from "../../assets/images/pages/software/fleetrun_tool_intervals.jpg";
import fleetrun_tool_tco from "../../assets/images/pages/software/fleetrun_tool_tco.jpg";
import fleetrun_tool_archive from "../../assets/images/pages/software/fleetrun_tool_archive.jpg";
import fleetrun_extra_2 from "../../assets/images/pages/software/fleetrun_extra_2.jpg";
import fleetrun_extra_3 from "../../assets/images/pages/software/fleetrun_extra_3.jpg";

import fuel_management_hero from "../../assets/images/pages/software/fuel_management_hero.jpg";
import fuel_management_extra_1 from "../../assets/images/pages/software/fuel_management_extra_1.jpg";
import fuel_management_tool_graphs from "../../assets/images/pages/software/fuel_management_tool_graphs.jpg";
import fuel_management_tool_notifications from "../../assets/images/pages/software/fuel_management_tool_notifications.jpg";
import fuel_management_tool_rating from "../../assets/images/pages/software/fuel_management_tool_rating.jpg";
import fuel_management_extra_2 from "../../assets/images/pages/software/fuel_management_extra_2.jpg";
import fuel_management_extra_3 from "../../assets/images/pages/software/fuel_management_extra_3.jpg";

import logistics_hero from "../../assets/images/pages/software/logistics_hero.jpg";
import logistics_extra_1 from "../../assets/images/pages/software/logistics_extra_1.jpg";
import logistics_tool_planner from "../../assets/images/pages/software/logistics_tool_planner.jpg";
import logistics_tool_app from "../../assets/images/pages/software/logistics_tool_app.jpg";
import logistics_tool_tracking from "../../assets/images/pages/software/logistics_tool_tracking.jpg";
import logistics_extra_2 from "../../assets/images/pages/software/logistics_extra_2.jpg";
import logistics_extra_3 from "../../assets/images/pages/software/logistics_extra_3.jpg";

const softwareImages = {
    nimbus: {
        heroImg: nimbus_hero,
        tools: [nimbus_extra_1, nimbus_tool_routes, nimbus_tool_dispatcher, nimbus_tool_flow],
        extraBlocks: [nimbus_extra_2, nimbus_extra_3, nimbus_extra_4]
    },
    hecterra: {
        heroImg: hecterra_hero,
        tools: [hecterra_extra_1, hecterra_tool_fields, hecterra_tool_work, hecterra_tool_tech],
        extraBlocks: [hecterra_extra_2, hecterra_extra_3, hecterra_extra_4]
    },
    eco_driving: {
        heroImg: eco_driving_hero,
        tools: [eco_driving_extra_1, eco_driving_tool_scoring, eco_driving_tool_details, eco_driving_tool_profiles],
        extraBlocks: [eco_driving_extra_2, eco_driving_extra_3, eco_driving_extra_4]
    },
    fleetrun: {
        heroImg: fleetrun_hero,
        tools: [fleetrun_extra_1, fleetrun_tool_intervals, fleetrun_tool_tco, fleetrun_tool_archive],
        extraBlocks: [fleetrun_extra_2, fleetrun_extra_3]
    },
    fuel_management: {
        heroImg: fuel_management_hero,
        tools: [fuel_management_extra_1, fuel_management_tool_graphs, fuel_management_tool_notifications, fuel_management_tool_rating],
        extraBlocks: [fuel_management_extra_2, fuel_management_extra_3]
    },
    logistics: {
        heroImg: logistics_hero,
        tools: [logistics_extra_1, logistics_tool_planner, logistics_tool_app, logistics_tool_tracking],
        extraBlocks: [logistics_extra_2, logistics_extra_3]
    },
    wiatag: {
        heroImg: logistics_hero, // reused
        tools: [nimbus_tool_routes, logistics_tool_app, nimbus_tool_dispatcher, nimbus_tool_flow], // reused
        extraBlocks: [logistics_extra_1, logistics_extra_2, eco_driving_extra_3] // reused
    }
};

type SoftwareKey = keyof typeof softwareImages;

export const getSoftwareData = (lang: Locale, key: string) => {
    // Convert URL hyphen (eco-driving) to internal underscore (eco_driving)
    const k = key.replace(/-/g, "_") as SoftwareKey;

    // Validate key
    if (!softwareImages[k]) return null;

    const lang1 = softwareContent1[lang] || softwareContent1.ru;
    const lang2 = softwareContent2[lang] || softwareContent2.ru;

    const ui = softwareContent1[lang]?.nimbus?.ui || softwareContent1.ru.nimbus.ui;

    // Find text data
    const textData = lang1[k] || lang2[k] || softwareContent1.ru[k] || softwareContent2.ru[k];

    if (!textData) return null;

    return {
        ...textData,
        heroImg: softwareImages[k].heroImg,
        ui: ui,
        tools: textData.tools.map((t: any, i: number) => ({
            ...t,
            id: i.toString(),
            img: softwareImages[k].tools[i]
        })),
        extraBlocks: textData.extraBlocks.map((b: any, i: number) => ({
            ...b,
            type: "image-text",
            reverse: i % 2 !== 0,
            img: softwareImages[k].extraBlocks[i]
        }))
    };
};
