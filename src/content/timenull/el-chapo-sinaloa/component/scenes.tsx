import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["keranjang cucian", "2001"],
    "bab-2": ["terowongan", "1,5 km"],
    "bab-3": ["Los Mochis", "ekstradisi"],
    "bab-4": ["Brooklyn", "seumur hidup"],
    "vonis": ["Seumur hidup tanpa parole (AS)."],
    "sesudahnya": ["Kartel tidak mati bersamanya."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
