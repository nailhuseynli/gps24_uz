import { fmc130 } from './fmc130';
import { fmb140 } from './fmb140';
import { fmc920 } from './fmc920';
import { gv50 } from './gv50';
import type { Locale } from "../../types";

export const equipmentContent = {
    "teltonika-130": fmc130,
    "teltonika-140": fmb140,
    "teltonika-920": fmc920,
    "queclink-gv50": gv50,
};

export const getEquipmentData = (slug: string, lang: Locale) => {
    const content = equipmentContent[slug as keyof typeof equipmentContent];
    if (!content) return null;
    return content[lang];
};
