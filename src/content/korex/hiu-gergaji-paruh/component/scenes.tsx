import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PARUH GERGAJI", "GIGI LATERAL"],
    "bab-2": ["AYUN SAMBAR", "KILAT PARUH"],
    "bab-3": ["SENSOR LISTRIK", "DI PARUH GERGAJI"],
    "bab-4": ["KRITIS PUNAH", "IUCN MERAH"],
    "vonis": ["GERGAJI"],
    "sesudahnya": ["PARUH"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
