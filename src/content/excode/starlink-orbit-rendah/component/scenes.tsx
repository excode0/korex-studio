import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["±550 KM", "GEO 36.000 KM"],
    "bab-2": ["ESTAFET", "RIBUAN"],
    "bab-3": ["PHASED ARRAY", "ELEKTRONIK"],
    "bab-4": ["TERPENCIL", "BERGERAK"],
    "vonis": ["±550 KM", "LEO"],
    "sesudahnya": ["KOMPETISI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
