import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MOTOR CEPAT", "TORSI KECIL"],
    "bab-2": ["REDUKSI GIR", "TORSI LIPAT"],
    "bab-3": ["SELIP AMAN", "ANGKA TORSI"],
    "bab-4": ["PLASTIK LOGAM", "SATU BOR"],
    "vonis": ["TORSI BOR"],
    "sesudahnya": ["GIRBOKS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
