import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["DEKADE TANPA BUNGA", "TABUNGAN ENERGI"],
    "bab-2": ["MEKAR SERENTAK", "BIJI MELIMPAH"],
    "bab-3": ["MATI MASSAL", "SEKALI SEUMUR"],
    "bab-4": ["LEDAKAN Tikus", "EKOLOGI RANTAI"],
    "vonis": ["MASSAL"],
    "sesudahnya": ["GREGARIOUS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
