import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1901", "ANTIKYTHERA"],
    "bab-2": ["37+ GIGI", "ANALOG"],
    "bab-3": ["SAROS 18 THN", "OLIMPIADE"],
    "bab-4": ["1.500 THN", "TANPA PENERUS"],
    "vonis": ["37+ GIGI", "±150 SM"],
    "sesudahnya": ["CT SCAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
