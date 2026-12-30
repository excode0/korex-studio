import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1983", "±600 KLAIM"],
    "bab-2": ["TERBANTAH", "CATATAN PERJALANAN"],
    "bab-3": ["1 VONIS", "TEXAS"],
    "bab-4": ["1998", "2001 WAFAT"],
    "vonis": ["1 VONIS", "600 KLAIM GUGUR"],
    "sesudahnya": ["STUDI INTEROGASI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
