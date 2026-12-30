import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SENSOR MUNGIL", "UKUR TERUS"],
    "bab-2": ["DI LUAR", "NAIK TERANG"],
    "bab-3": ["DI REDUP", "TURUN LEMBUT"],
    "bab-4": ["BELAJAR KEBIASAAN", "LOKAL SAJA"],
    "vonis": ["ADAPTIF"],
    "sesudahnya": ["SENSOR CAHAYA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
