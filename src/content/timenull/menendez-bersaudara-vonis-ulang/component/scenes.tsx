import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1989", "BEVERLY HILLS"],
    "bab-2": ["1996", "SEUMUR HIDUP"],
    "bab-3": ["MITIGASI BARU", "DIPERDEBATKAN"],
    "bab-4": ["2025", "50-SEUMUR"],
    "vonis": ["50-SEUMUR", "2025"],
    "sesudahnya": ["PANTAU SIDANG BEBAS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
