import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1992", "MONTIGNY"],
    "bab-2": ["1992", "DITANGKAP CEPAT"],
    "bab-3": ["1996", "SEUMUR HIDUP"],
    "bab-4": ["TERSANGKA", "1 VONIS"],
    "vonis": ["1 VONIS", "SEUMUR HIDUP"],
    "sesudahnya": ["1992"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
