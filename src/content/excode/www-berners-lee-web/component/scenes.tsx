import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1989", "VAGUE BUT EXCITING"],
    "bab-2": ["URL", "HTTP", "HTML"],
    "bab-3": ["1991", "INFO.CERN.CH"],
    "bab-4": ["1993", "DOMAIN PUBLIK"],
    "vonis": ["1989", "1993"],
    "sesudahnya": ["TERBUKA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
