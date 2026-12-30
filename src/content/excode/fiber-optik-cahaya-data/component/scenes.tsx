import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["INTI KACA", "PANTUL TOTAL"],
    "bab-2": ["WDM", "MULTI WARNA"],
    "bab-3": ["1988", "TAT-8"],
    "bab-4": ["KEBAL", "PENGUAT OPTIK"],
    "vonis": ["WDM", "1988"],
    "sesudahnya": ["TERABIT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
