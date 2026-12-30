import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1950AN", "DATANG AUSTRALIA"],
    "bab-2": ["182 TAHUN", "HAMPIR 2 ABAD"],
    "bab-3": ["RATUSAN KG", "TERBESAR DARAT"],
    "bab-4": ["2006", "WAFAT 182 THN"],
    "vonis": ["182 TAHUN"],
    "sesudahnya": ["HARRIET"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
