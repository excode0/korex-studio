import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BERGANTIAN", "TIDAK PADAM PENUH"],
    "bab-2": ["NAPAS SADAR", "REFLEKS BAHAYA"],
    "bab-3": ["SATU MATA", "TERBUKA"],
    "bab-4": ["TETAP BERENANG", "REAKTIF"],
    "vonis": ["UNIHEMISFERIK", "SATU MATA"],
    "sesudahnya": ["JUGA PADA BURUNG"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
