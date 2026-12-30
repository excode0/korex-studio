import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["GRID ELEKTRODA", "DI BAWAH PLASTIK"],
    "bab-2": ["UBAH KAPASITANSI", "SENTUH JARI"],
    "bab-3": ["GESER KURSOR", "IKUT JARI"],
    "bab-4": ["MULTI SENTUH", "DUA JARI GESTUR"],
    "vonis": ["KAPASITIF"],
    "sesudahnya": ["GRID"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
