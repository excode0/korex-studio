import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["ANODA GRAFIT", "KATODA"],
    "bab-2": ["1991", "SONY"],
    "bab-3": ["DEGRADASI", "SIKLUS"],
    "bab-4": ["LFP", "NMC", "LCO"],
    "vonis": ["BOLAK-BALIK", "1991"],
    "sesudahnya": ["SOLID-STATE"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
