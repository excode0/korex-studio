import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2008", "ORLANDO"],
    "bab-2": ["DES 2008", "DITEMUKAN"],
    "bab-3": ["2011", "SIDANG FLORIDA"],
    "bab-4": ["2011", "BEBAS"],
    "vonis": ["BEBAS", "2011"],
    "sesudahnya": ["2011"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
