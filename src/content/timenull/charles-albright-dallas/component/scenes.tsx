import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1990–91", "3 KORBAN"],
    "bab-2": ["1991", "SAKSI BAR"],
    "bab-3": ["1991", "1 VONIS RESMI"],
    "bab-4": ["2020", "WAFAT PENJARA"],
    "vonis": ["1 VONIS", "SEUMUR HIDUP"],
    "sesudahnya": ["1990–91"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
