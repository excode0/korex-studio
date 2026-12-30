import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1982–84", "21 PEMUDA"],
    "bab-2": ["1983", "KORBAN LOLOS"],
    "bab-3": ["1986", "1 VONIS MATI"],
    "bab-4": ["1994", "WAFAT PENJARA"],
    "vonis": ["1 VONIS", "21 ATRIBUSI"],
    "sesudahnya": ["1982–84"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
