import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2004", "NARA"],
    "bab-2": ["2004", "DITANGKAP"],
    "bab-3": ["2006", "VONIS MATI"],
    "bab-4": ["2013", "EKSEKUSI"],
    "vonis": ["1 KORBAN", "EKSEKUSI"],
    "sesudahnya": ["2004"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
