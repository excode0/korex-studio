import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BERAT SENDIRI", "BOROS ENERGI"],
    "bab-2": ["SEIMBANG SEPARUH", "PERHITUNGAN PABRIKAN"],
    "bab-3": ["BERGANTIAN", "SELISIH KECIL"],
    "bab-4": ["REM RINGAN", "FONDASI KESELAMATAN"],
    "vonis": ["KONTRA"],
    "sesudahnya": ["PENYEIMBANG"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
