import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["GETAR KRISTAL", "PRESISI TINGGI"],
    "bab-2": ["32768 HZ", "PANGKAT DUA"],
    "bab-3": ["BAGI BERULANG", "SATU DETIK"],
    "bab-4": ["MELeset KECIL", "DETIK SEBULAN"],
    "vonis": ["32768"],
    "sesudahnya": ["KUARSA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
