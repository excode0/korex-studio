import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BELAJAR KATA", "MODEL RIVAL"],
    "bab-2": ["100+ KATA", "KONSEP PAHAM"],
    "bab-3": ["SETARA 5 TAHUN", "KOGNITIF BEO"],
    "bab-4": ["2007", "ABADI KOGNITIF"],
    "vonis": ["100 KATA"],
    "sesudahnya": ["ALEX"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
