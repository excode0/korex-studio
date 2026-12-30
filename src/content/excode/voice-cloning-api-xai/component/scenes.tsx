import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1 MEI 2026", "204 JT"],
    "bab-2": ["SAMPEL", "API SUARA"],
    "bab-3": ["PERSETUJUAN", "LABEL"],
    "bab-4": ["2039 PELUNCURAN", "HYPE"],
    "vonis": ["204 JT", "2026"],
    "sesudahnya": ["LABEL SINTETIS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
