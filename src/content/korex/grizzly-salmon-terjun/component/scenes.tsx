import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MUSIM PANAS", "KE HULU SUNGAI"],
    "bab-2": ["TUNGGU DIAM", "BATU BASAH TERJUN"],
    "bab-3": ["SAMBAR UDARA", "GIGITAN PRESISI"],
    "bab-4": ["PENONTON AMAN", "TERMASYHUR"],
    "vonis": ["BROOKS FALLS"],
    "sesudahnya": ["SALMON TERJUN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
