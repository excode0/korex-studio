import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2011", "OSLO BOM"],
    "bab-2": ["UTOYA", "69 TEWAS"],
    "bab-3": ["2011", "DITANGKAP"],
    "bab-4": ["2012", "PENCEGAHAN"],
    "vonis": ["77 KORBAN", "PENCEGAHAN"],
    "sesudahnya": ["2011"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
