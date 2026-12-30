import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["3 JANGKAR", "30 AMFORA"],
    "bab-2": ["4.400–4.700 THN", "AMFORA"],
    "bab-3": ["ZAMAN PERUNGGU", "±2560 SM"],
    "bab-4": ["BATU+TEMBIKAR", "ARSIP LAUT"],
    "vonis": ["4.700 THN", "TERTUA"],
    "sesudahnya": ["TERUS DIBACA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
