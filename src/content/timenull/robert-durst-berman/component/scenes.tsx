import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1982", "KATHIE HILANG"],
    "bab-2": ["2000", "BERMAN TEWAS"],
    "bab-3": ["2003", "BEBAS BLACK"],
    "bab-4": ["2022", "WAFAT PENJARA"],
    "vonis": ["1 VONIS", "2021"],
    "sesudahnya": ["1982–2021"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
