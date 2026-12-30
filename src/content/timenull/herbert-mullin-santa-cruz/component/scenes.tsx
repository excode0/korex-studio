import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["DELUSI GEMPA", "SANTA CRUZ"],
    "bab-2": ["13 KORBAN", "ACAK SEPENUHNYA"],
    "bab-3": ["1973", "10 DIAKUI"],
    "bab-4": ["2022", "WAFAT PENJARA"],
    "vonis": ["10 VONIS", "13 KORBAN"],
    "sesudahnya": ["1972–73"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
