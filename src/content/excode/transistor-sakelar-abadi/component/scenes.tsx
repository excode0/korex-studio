import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1947", "BELL LABS"],
    "bab-2": ["SAKELAR", "PENGUAT"],
    "bab-3": ["PULUHAN M", "NANOMETER"],
    "bab-4": ["1950-AN", "DI MANA-MANA"],
    "vonis": ["1947", "PULUHAN M"],
    "sesudahnya": ["NANOMETER"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
