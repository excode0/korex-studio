import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PERSELISIHAN", "MADISON 1992"],
    "bab-2": ["1992", "SHARER TEWAS"],
    "bab-3": ["VONIS BERBEDA", "4 PELAKU"],
    "bab-4": ["2019", "WAFAT PENJARA"],
    "vonis": ["4 VONIS", "1992"],
    "sesudahnya": ["1992"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
