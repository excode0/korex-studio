import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["9 SEP 1947", "RELAY 70"],
    "bab-2": ["FIRST ACTUAL CASE", "SMITHSONIAN"],
    "bab-3": ["LEBIH TUA", "BUKAN ORIGIN"],
    "bab-4": ["HOPPER", "DEBUGGING"],
    "vonis": ["1947", "SMITHSONIAN"],
    "sesudahnya": ["DIPAMERKAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
