import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1936", "TOKYO"],
    "bab-2": ["1936", "SIDANG BESAR"],
    "bab-3": ["6 TAHUN", "VONIS"],
    "bab-4": ["1941", "BEBAS"],
    "vonis": ["6 TAHUN", "AMNESTI"],
    "sesudahnya": ["1936"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
