import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["GOLDEN GLOVE", "1970–74"],
    "bab-2": ["1975", "BAU LOTENG"],
    "bab-3": ["1976", "RSJ SEUMUR"],
    "bab-4": ["1998", "WAFAT RSJ"],
    "vonis": ["4 KORBAN", "RSJ SEUMUR"],
    "sesudahnya": ["1970–74"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
