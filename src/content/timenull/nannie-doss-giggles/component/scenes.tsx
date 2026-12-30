import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PULUHAN THN", "ARSENIK"],
    "bab-2": ["1953", "ARSENIK DITEMUKAN"],
    "bab-3": ["11 DIAKUI", "4 SUAMI"],
    "bab-4": ["1954", "OKLAHOMA"],
    "vonis": ["11 KORBAN", "1954"],
    "sesudahnya": ["GIGGLING GRANNY"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
