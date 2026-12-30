import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["LEBAR BERARTI", "DUA BELAS DIGIT"],
    "bab-2": ["LASER MENYAPU", "PANTUL DIUKUR"],
    "bab-3": ["DIGIT CEK", "GAGAL DIULANG"],
    "bab-4": ["COCOK CEPAT", "TOTAL BELANJA"],
    "vonis": ["UPC"],
    "sesudahnya": ["PINDAI CEPAT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
