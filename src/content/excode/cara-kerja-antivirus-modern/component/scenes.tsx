import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SIGNATURE", "KARANTINA"],
    "bab-2": ["HEURISTIK", "SKOR CURIGA"],
    "bab-3": ["PERILAKU", "BLOKIR"],
    "bab-4": ["CLOUD", "TERBARU"],
    "vonis": ["3 LAPIS", "REAL-TIME"],
    "sesudahnya": ["TERBARU"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
