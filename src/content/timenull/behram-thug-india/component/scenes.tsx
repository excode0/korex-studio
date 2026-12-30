import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["THUGGEE", "JALAN INDIA"],
    "bab-2": ["1830AN", "INTEROGASI SLEEMAN"],
    "bab-3": ["931 KLAIM", "ARSIP KOLONIAL"],
    "bab-4": ["1840", "DIGANTUNG"],
    "vonis": ["931 KLAIM", "1840"],
    "sesudahnya": ["ARSIP"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
