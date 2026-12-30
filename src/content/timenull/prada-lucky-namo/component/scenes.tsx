import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["6 AGU 2025", "NAGEKEO"],
    "bab-2": ["17 TERDAKWA", "41-K"],
    "bab-3": ["9 TAHUN", "6 TAHUN", "PECAT"],
    "bab-4": ["RP32 JUTA", "14 HARI"],
    "vonis": ["17 TERDAKWA", "PEMECATAN"],
    "sesudahnya": ["PANTAU BANDING"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
