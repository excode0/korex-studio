import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["±300 SM", "AMBISI TOTAL"],
    "bab-2": ["MOUSEION", "ILMUWAN TINGGAL"],
    "bab-3": ["48 SM", "RUSAK SEBAGIAN"],
    "bab-4": ["LEGENDA", "MUNDUR BERTAHAP"],
    "vonis": ["±300 SM", "BERTAHAP"],
    "sesudahnya": ["2002 DIBUKA LAGI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
