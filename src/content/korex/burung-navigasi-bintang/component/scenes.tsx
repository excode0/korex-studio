import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BELAJAR MUDA", "POROS LANGIT"],
    "bab-2": ["BUKTI LAB", "TANPA PERNAH MIGRASI"],
    "bab-3": ["KOMPAS GABUNGAN", "BANYAK SISTEM"],
    "bab-4": ["RIBUAN KM", "PETA AWAL"],
    "vonis": ["KOMPAS BINTANG"],
    "sesudahnya": ["BELAJAR MUDA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
