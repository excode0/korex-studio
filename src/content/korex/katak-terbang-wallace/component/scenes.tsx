import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SELAPUT LEBAR", "PARASUT ALAMI"],
    "bab-2": ["LUNCUR JAUH", "ANTAR POHON"],
    "bab-3": ["DAPAT AMAN", "BANTALAN LENGKET"],
    "bab-4": ["HINDAR LANTAI", "AMAN KANOPI"],
    "vonis": ["PARASUT"],
    "sesudahnya": ["LUNCUR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
