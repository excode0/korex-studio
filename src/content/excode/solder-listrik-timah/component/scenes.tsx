import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["UJUNG PANAS", "RATUSAN DERAJAT"],
    "bab-2": ["LELEH KILAT", "BASAHI KONTAK"],
    "bab-3": ["BEKU CEPAT", "KRISTAL PERMANEN"],
    "bab-4": ["ASAP TIMAH", "JANGAN HIRUP"],
    "vonis": ["SOLDER"],
    "sesudahnya": ["TIMAH"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
