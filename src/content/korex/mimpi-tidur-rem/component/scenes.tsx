import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1953", "REM"],
    "bab-2": ["ATONIA", "TUBUH DIAM"],
    "bab-3": ["±90 MENIT", "SIKLUS"],
    "bab-4": ["TERBUKA", "DIPERDEBATKAN"],
    "vonis": ["1953", "±90 MENIT"],
    "sesudahnya": ["EEG"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
