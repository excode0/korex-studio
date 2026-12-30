import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1945–82", "KANADA TEXAS"],
    "bab-2": ["1982", "HOUSTON"],
    "bab-3": ["3 VONIS CA", "SEUMUR BERTURUT"],
    "bab-4": ["2007", "WAFAT PENJARA"],
    "vonis": ["3 VONIS", "12 ATRIBUSI"],
    "sesudahnya": ["1945–82"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
