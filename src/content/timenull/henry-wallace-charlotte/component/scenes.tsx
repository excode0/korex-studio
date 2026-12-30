import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1990–94", "9 KORBAN DUGAAN"],
    "bab-2": ["1994", "DITANGKAP"],
    "bab-3": ["VONIS MATI", "3 RESMI"],
    "bab-4": ["2025", "SUNTIK MATI"],
    "vonis": ["3 VONIS", "EKSEKUSI 2025"],
    "sesudahnya": ["1990–94"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
