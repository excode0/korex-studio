import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["WAJAH JANTUNG", "PUTIH SEMPURNA"],
    "bab-2": ["PARABOLA WAJAH", "FOKUSKAN BUNYI"],
    "bab-3": ["GELAP TOTAL", "LOKALISASI PRESISI"],
    "bab-4": ["GLOBAL KOSMOPOLIT", "SAHABAT PETANI"],
    "vonis": ["JANTUNG"],
    "sesudahnya": ["TYTO"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
