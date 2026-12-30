import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["5 AGU 2026", "FDA"],
    "bab-2": ["±50 RB", "DOUBLE-BLIND"],
    "bab-3": ["26,6%", "RELATIF"],
    "bab-4": ["MUSIMAN", "PLATFORM"],
    "vonis": ["FDA 2026", "26,6%"],
    "sesudahnya": ["TIAP MUSIM"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
