import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["FRISSON", "MERINDING"],
    "bab-2": ["DOPAMIN", "AKUMBENS"],
    "bab-3": ["±50–70%", "BERBEDA-BEDA"],
    "bab-4": ["ANTISIPASI", "PREDIKSI"],
    "vonis": ["DOPAMIN", "2011"],
    "sesudahnya": ["STUDIO 2011"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
