import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KLAIM BAYARAN", "20 TAHUN"],
    "bab-2": ["1986", "DITANGKAP"],
    "bab-3": ["1988", "5 VONIS"],
    "bab-4": ["2006", "WAFAT PENJARA"],
    "vonis": ["5 VONIS", "KLAIM 100+"],
    "sesudahnya": ["1986"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
