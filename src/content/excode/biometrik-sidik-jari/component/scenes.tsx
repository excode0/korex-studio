import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["UNIK", "SEJAK LAHIR"],
    "bab-2": ["MINUTIAE", "TEMPLATE"],
    "bab-3": ["2013", "TOUCH ID"],
    "bab-4": ["ENKLAVE AMAN", "LOKAL"],
    "vonis": ["MINUTIAE", "2013"],
    "sesudahnya": ["MULTI-FAKTOR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
