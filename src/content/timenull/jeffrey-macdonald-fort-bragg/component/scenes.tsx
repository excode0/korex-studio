import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1970", "FORT BRAGG"],
    "bab-2": ["PENYIDIKAN PANJANG", "SENDIRI DIDUGA"],
    "bab-3": ["1979", "3 VONIS"],
    "bab-4": ["DITOLAK TERUS", "SEUMUR"],
    "vonis": ["3 VONIS", "SEUMUR BERURUTAN"],
    "sesudahnya": ["1970"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
