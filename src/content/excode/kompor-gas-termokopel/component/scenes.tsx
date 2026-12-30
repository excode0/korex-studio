import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["API PILOT", "SIAGA TERUS"],
    "bab-2": ["MILIVOLT API", "SEEBECK"],
    "bab-3": ["API PADAM", "KATUP TUTUP"],
    "bab-4": ["TANPA BATERAI", "FAIL SAFE"],
    "vonis": ["TERMOKOPEL"],
    "sesudahnya": ["GAS AMAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
