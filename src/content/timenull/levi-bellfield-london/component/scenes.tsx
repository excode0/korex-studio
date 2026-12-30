import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2002", "13 TAHUN"],
    "bab-2": ["2003–04", "TERHUBUNG"],
    "bab-3": ["2011", "3 VONIS"],
    "bab-4": ["TARIF PENUH", "2011"],
    "vonis": ["3 VONIS", "TARIF PENUH"],
    "sesudahnya": ["2002"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
