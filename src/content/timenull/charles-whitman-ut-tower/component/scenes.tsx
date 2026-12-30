import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1966", "AUSTIN"],
    "bab-2": ["90+ MENIT", "DARI MENARA"],
    "bab-3": ["1966", "DI DEK"],
    "bab-4": ["TUMOR OTAK", "DEBAT LAMA"],
    "vonis": ["MENARA UT", "1966"],
    "sesudahnya": ["1966"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
