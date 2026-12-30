import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1992–2010", "ANGARSK"],
    "bab-2": ["2012", "DNA KUNCI"],
    "bab-3": ["2015", "22 VONIS"],
    "bab-4": ["2018", "78 TOTAL"],
    "vonis": ["78 VONIS", "2 SEUMUR HIDUP"],
    "sesudahnya": ["2015–2018"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
