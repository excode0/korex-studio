import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["METAN TERKURUNG", "GELEMBUNG ES"],
    "bab-2": ["ES MENIPIS", "BUNYI TURUN NAIK"],
    "bab-3": ["ALASKA HINGGA ALPEN", "LUAS"],
    "bab-4": ["PENANDA MUSIM", "KALENDER ALAM"],
    "vonis": ["SINGING ICE"],
    "sesudahnya": ["BUNYI ES"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
