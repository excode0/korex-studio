import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1998", "WAKAYAMA"],
    "bab-2": ["ARSENIK", "DITEMUKAN"],
    "bab-3": ["2002", "VONIS MATI"],
    "bab-4": ["2008", "EKSEKUSI"],
    "vonis": ["4 KORBAN", "EKSEKUSI"],
    "sesudahnya": ["1998"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
