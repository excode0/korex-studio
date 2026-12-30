import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1893", "CHICAGO"],
    "bab-2": ["1894", "PITEZEL"],
    "bab-3": ["9 DIAKUI", "PITEZEL"],
    "bab-4": ["1896", "PHILADELPHIA"],
    "vonis": ["1896", "9 DIAKUI"],
    "sesudahnya": ["LEGENDA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
