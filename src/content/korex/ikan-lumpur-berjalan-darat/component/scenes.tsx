import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SIRIP LENGAN", "JALAN LUMPUR"],
    "bab-2": ["NAPAS KULIT", "LEMBAB TERUS"],
    "bab-3": ["LIANG LUMPUR", "WILAYAH JANTAN"],
    "bab-4": ["DUA DUNIA", "BERGANTIAN PASANG"],
    "vonis": ["MUDSKIPPER"],
    "sesudahnya": ["DUA DUNIA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
