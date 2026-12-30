import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TEMBUS PANDANG", "ORGAN TERLIHAT"],
    "bab-2": ["TIDUR TERBALIK", "BAWAH DAUN"],
    "bab-3": ["AKTIF MALAM", "SUNGAI KECIL"],
    "bab-4": ["RATUSAN SPESIES", "KERAGAMAN AMERIKA"],
    "vonis": ["TRANSPARAN"],
    "sesudahnya": ["KACA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
