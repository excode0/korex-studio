import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["LOSS", "GRADIENT"],
    "bab-2": ["BOBOT", "BERLAPIS"],
    "bab-3": ["BACKPROP", "DESCENT"],
    "bab-4": ["GENERALISASI", "STATISTIK"],
    "vonis": ["BACKPROP", "GRADIENT"],
    "sesudahnya": ["SKALA BESAR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
