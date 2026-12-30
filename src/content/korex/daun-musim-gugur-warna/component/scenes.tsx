import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KLOROFIL", "TERURAI"],
    "bab-2": ["KAROTENOID", "TERUNGKAP"],
    "bab-3": ["ANTOSIANIN", "GULA"],
    "bab-4": ["URUTAN", "MUSIMAN"],
    "vonis": ["KLOROFIL", "ANTOSIANIN"],
    "sesudahnya": ["SIKLUS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
