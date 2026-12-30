import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SEHELAI RAMBUT", "DUA LAPIS KACA"],
    "bab-2": ["PANTUL TOTAL", "TERKURUNG INTI"],
    "bab-3": ["RIBUAN KM", "ANTARBENUA"],
    "bab-4": ["RAPUH PRESISI", "LEBUR UJUNG"],
    "vonis": ["SERAT OPTIK"],
    "sesudahnya": ["PANTUL TOTAL"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
