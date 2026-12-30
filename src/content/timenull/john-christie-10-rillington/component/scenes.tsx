import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["10 RILLINGTON", "LONDON"],
    "bab-2": ["1950", "EVANS DIGANTUNG"],
    "bab-3": ["1953", "DITEMUKAN"],
    "bab-4": ["1953", "DIGANTUNG"],
    "vonis": ["6 KORBAN", "PARDON EVANS"],
    "sesudahnya": ["1943–66"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
