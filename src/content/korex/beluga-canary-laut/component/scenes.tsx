import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KANARI LAUT", "JULUKAN PELAUT"],
    "bab-2": ["RATUSAN JENIS", "REPERTOAR LUAS"],
    "bab-3": ["TIRU ASING", "MESIN DAN MANUSIA"],
    "bab-4": ["MELON KEPALA", "PENGARAH SUARA"],
    "vonis": ["KANARI LAUT"],
    "sesudahnya": ["170 SUARA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
