import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1929–30", "PANIK KOTA"],
    "bab-2": ["1930", "MENANGKAP"],
    "bab-3": ["1931", "9 VONIS"],
    "bab-4": ["1931", "COLOGNE"],
    "vonis": ["9 VONIS", "1931"],
    "sesudahnya": ["1930"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
