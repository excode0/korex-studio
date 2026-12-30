import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1916", "CINKOTA"],
    "bab-2": ["23 JASAD", "DITEMUKAN"],
    "bab-3": ["KISS HILANG", "TAK TERTANGKAP"],
    "bab-4": ["TAK DIKETAHUI", "SATU ABAD"],
    "vonis": ["23 JASAD", "HILANG"],
    "sesudahnya": ["1916"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
