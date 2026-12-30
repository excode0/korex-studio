import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2006", "6 MINGGU"],
    "bab-2": ["DNA COCOK", "DITANGKAP"],
    "bab-3": ["2008", "5 VONIS"],
    "bab-4": ["TARIF PENUH", "HINGGA KINI"],
    "vonis": ["5 VONIS", "SEUMUR PENUH"],
    "sesudahnya": ["2006"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
