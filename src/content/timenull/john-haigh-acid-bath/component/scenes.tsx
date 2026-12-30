import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TIPU HARTA", "LONDON"],
    "bab-2": ["1949", "DICURIGAI"],
    "bab-3": ["6 TERBUKTI", "9 DIAKUI"],
    "bab-4": ["1949", "WANDSWORTH"],
    "vonis": ["6 VONIS", "GANTUNG"],
    "sesudahnya": ["1941–49"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
