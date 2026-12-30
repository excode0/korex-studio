import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["3 RANTE", "WARISAN"],
    "bab-2": ["23 APR 2025", "SIMALUNGUN"],
    "bab-3": ["PASAL 340", "20 THN TUNTUTAN"],
    "bab-4": ["20 TAHUN", "2025"],
    "vonis": ["20 TAHUN", "PASAL 340"],
    "sesudahnya": ["PANTAU FINALITAS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
