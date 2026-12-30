import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PUNAH DIYAKINI", "66 JUTA TAHUN"],
    "bab-2": ["1938", "HIDUP LAGI"],
    "bab-3": ["1997", "INDONESIA"],
    "bab-4": ["SIRIP LENGAN", "JEMBATAN EVOLUSI"],
    "vonis": ["HIDUP LAGI"],
    "sesudahnya": ["LATIMERIA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
