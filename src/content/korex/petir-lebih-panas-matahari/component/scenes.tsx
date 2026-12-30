import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["30.000 K", "5X MATAHARI"],
    "bab-2": ["PLASMA", "GUNTUR"],
    "bab-3": ["MILIDETIK", "SINGKAT"],
    "bab-4": ["FULGURIT", "ARUS RAKSASA"],
    "vonis": ["30.000 K", "5X MATAHARI"],
    "sesudahnya": ["SAMBARAN BERIKUT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
