import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["-430 M", "TERENDAH DI DARAT"],
    "bab-2": ["±34%", "10x LAUT BIASA"],
    "bab-3": ["MASSA JENIS", "MENGAPUNG"],
    "bab-4": ["MENYUSUT", "AMBLESAN"],
    "vonis": ["-430 M", "±34%"],
    "sesudahnya": ["PERMUKAAN TURUN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
