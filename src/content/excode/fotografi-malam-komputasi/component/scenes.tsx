import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SATU FRAME", "TERLALU GELAP"],
    "bab-2": ["BELASAN FRAME", "BERTURUTAN"],
    "bab-3": ["JAHIT TERBAIK", "DERAU TURUN"],
    "bab-4": ["TOLERANSI GOYANG", "DIAM TERBAIK"],
    "vonis": ["MODE MALAM"],
    "sesudahnya": ["GABUNG FRAME"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
