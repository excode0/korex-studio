import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["48%", "1 MENIT"],
    "bab-2": ["FULL-DUPLEX", "REAL-TIME"],
    "bab-3": ["PERINGKAT 1", "BENCHMARK"],
    "bab-4": ["AVATAR", "ANTARMUKA"],
    "vonis": ["48%", "FULL-DUPLEX"],
    "sesudahnya": ["LABEL AI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
