import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BERULANG", "SEJAK REMAJA"],
    "bab-2": ["AUTOBIOGRAFI", "21 DIAKUI"],
    "bab-3": ["VONIS MATI", "1930"],
    "bab-4": ["1930", "LEAVENWORTH"],
    "vonis": ["21 KLAIM", "VONIS MATI"],
    "sesudahnya": ["1930"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
