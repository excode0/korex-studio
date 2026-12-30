import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["RATUSAN WATT", "SEBESAR KUKU"],
    "bab-2": ["ISI CELAH", "PANAS LANCAR"],
    "bab-3": ["SIRIP LUAS", "BUANG EFEKTIF"],
    "bab-4": ["DEBU MENYUMBAT", "PANAS NAIK"],
    "vonis": ["HEATSINK"],
    "sesudahnya": ["CPU PANAS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
