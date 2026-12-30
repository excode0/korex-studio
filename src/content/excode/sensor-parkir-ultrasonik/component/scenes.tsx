import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["40 KHZ", "TAK TERDENGAR"],
    "bab-2": ["UKUR GEMA", "JARAK PRESISI"],
    "bab-3": ["BIP RAPAT", "DEKAT BAHAYA"],
    "bab-4": ["TITIK BUTA", "BUKAN PENGGANTI"],
    "vonis": ["ULTRASONIK"],
    "sesudahnya": ["40 KHZ"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
