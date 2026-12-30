import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["VOLATIL", "LISTRIK MATI = KOSONG"],
    "bab-2": ["NON-VOLATIL", "TETAP ADA"],
    "bab-3": ["MUAT KE RAM", "SWAPPING"],
    "bab-4": ["MULTITASKING", "BUKAN PENGGANTI"],
    "vonis": ["VOLATIL", "NON-VOLATIL"],
    "sesudahnya": ["NVMe"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
