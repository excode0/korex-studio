import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BPE", "SUBWORD"],
    "bab-2": ["2017", "ATTENTION"],
    "bab-3": ["NEXT TOKEN", "BERULANG"],
    "bab-4": ["CONTEXT WINDOW", "TERBATAS"],
    "vonis": ["BPE", "2017"],
    "sesudahnya": ["PER TOKEN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
