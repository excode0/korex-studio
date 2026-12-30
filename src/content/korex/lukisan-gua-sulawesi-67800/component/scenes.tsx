import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["67.800 THN", "LEBIH TUA 1.000 THN"],
    "bab-2": ["BRUMM", "DITANTANG"],
    "bab-3": ["STENSIL TANGAN", "PIGMEN"],
    "bab-4": ["2026", "SULAWESI"],
    "vonis": ["67.800 THN", "TERTUA"],
    "sesudahnya": ["TERUS DITEMUKAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
