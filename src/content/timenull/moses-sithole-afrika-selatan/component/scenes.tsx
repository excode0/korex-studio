import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["GAUTENG", "1994–95"],
    "bab-2": ["1995", "DITANGKAP"],
    "bab-3": ["1997", "2410 TAHUN"],
    "bab-4": ["HINGGA KINI", "2410 THN"],
    "vonis": ["38 KORBAN", "2410 THN"],
    "sesudahnya": ["1994–95"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
