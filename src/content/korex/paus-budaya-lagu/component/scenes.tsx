import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BERUBAH", "MUSIMAN"],
    "bab-2": ["DIFUSI", "ANTARPOPULASI"],
    "bab-3": ["DIALEK", "WILAYAH"],
    "bab-4": ["BELAJAR SOSIAL", "TANPA SEKOLAH"],
    "vonis": ["DIFUSI BUDAYA", "PASIFIK"],
    "sesudahnya": ["MUSIM BERIKUT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
