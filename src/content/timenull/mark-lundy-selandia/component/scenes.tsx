import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2000", "PALMERSTON"],
    "bab-2": ["2002", "DIBATALKAN"],
    "bab-3": ["2013", "VONIS LAGI"],
    "bab-4": ["MIN 17 THN", "SELANDIA"],
    "vonis": ["VONIS ULANG", "2013"],
    "sesudahnya": ["2000"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
