import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["RP40 M", "VONIS LEPAS"],
    "bab-2": ["20 AGU 2025", "RINCIAN SUAP"],
    "bab-3": ["12,5 TAHUN", "RP14,73 M"],
    "bab-4": ["YUDIKATIF", "PENGEMBALIAN SUAP"],
    "vonis": ["12,5 TAHUN", "RP14,73 M"],
    "sesudahnya": ["PANTAU PUTUSAN AKHIR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
