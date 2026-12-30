import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1957", "PLAINFIELD"],
    "bab-2": ["2 KORBAN", "1954+1957"],
    "bab-3": ["1958", "INSTITUSI"],
    "bab-4": ["PSYCHO 1960", "3 FILM"],
    "vonis": ["1957", "1984"],
    "sesudahnya": ["1984"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
