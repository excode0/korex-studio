import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["AIR SABUN", "RENDAM AWAL"],
    "bab-2": ["PUTAR BOLAK", "GOSOK MEKANIS"],
    "bab-3": ["RIBUAN RPM", "AIR KELUAR"],
    "bab-4": ["SENSOR SEIMBANG", "ANTI GETAR"],
    "vonis": ["CUCI PUTAR"],
    "sesudahnya": ["SPIN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
