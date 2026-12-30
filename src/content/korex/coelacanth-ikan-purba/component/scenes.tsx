import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1938", "AFRIKA SELATAN"],
    "bab-2": ["±66 JT THN", "FOSIL TERAKHIR"],
    "bab-3": ["SIRIP LOBUS", "PERENANG LAMBAT"],
    "bab-4": ["SULAWESI 1997", "SPESIES KEDUA"],
    "vonis": ["1938", "1997"],
    "sesudahnya": ["LANGKA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
