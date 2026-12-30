import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["FOTODIODA", "ADC"],
    "bab-2": ["RGGB", "DEMOSAIC"],
    "bab-3": ["ADC", "PROSESOR GAMBAR"],
    "bab-4": ["UKURAN PIKSEL", "CAHAYA REDUP"],
    "vonis": ["CMOS", "RGGB"],
    "sesudahnya": ["MULTI-FRAME"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
