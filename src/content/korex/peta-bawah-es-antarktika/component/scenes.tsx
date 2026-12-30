import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["DIGITAL", "TAJAM"],
    "bab-2": ["SATELIT", "GLETSER"],
    "bab-3": ["RIBUAN BUKIT", "BARU"],
    "bab-4": ["IKLIM", "GLETSER"],
    "vonis": ["RIBUAN BUKIT", "2026"],
    "sesudahnya": ["MODEL BARU"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
