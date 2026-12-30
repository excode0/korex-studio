import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["FOTON MASUK", "ELEKTRON BEBAS"],
    "bab-2": ["DAYA MIKRO", "LAYAR HIDUP"],
    "bab-3": ["TANPA BATERAI", "SELALU SIAP"],
    "bab-4": ["GELAP MATI", "CAHAYA HARUS ADA"],
    "vonis": ["FOTOVOLTAIK"],
    "sesudahnya": ["SURYA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
