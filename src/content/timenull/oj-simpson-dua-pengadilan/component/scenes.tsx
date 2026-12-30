import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1994", "BRENTWOOD"],
    "bab-2": ["1994", "BRONCO PUTIH"],
    "bab-3": ["1995", "BEBAS PIDANA"],
    "bab-4": ["1997", "33,5 JT DOLAR"],
    "vonis": ["BEBAS 1995", "33,5 JT 1997"],
    "sesudahnya": ["1995–1997"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
