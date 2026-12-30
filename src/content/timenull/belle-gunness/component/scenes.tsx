import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["IKLAN", "PELAMAR HILANG"],
    "bab-2": ["1908", "KEBAKARAN"],
    "bab-3": ["8 KORBAN", "LAHAN"],
    "bab-4": ["TANPA KEPALA", "DIPERDEBATKAN"],
    "vonis": ["8 KORBAN", "1908"],
    "sesudahnya": ["MISTERI TERBUKA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
