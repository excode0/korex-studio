import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1992–99", "11 KORBAN"],
    "bab-2": ["1999", "8 TONG"],
    "bab-3": ["2003", "11 VONIS"],
    "bab-4": ["HINGGA KINI", "SNOWTOWN"],
    "vonis": ["11 KORBAN", "8 TONG"],
    "sesudahnya": ["1999"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
