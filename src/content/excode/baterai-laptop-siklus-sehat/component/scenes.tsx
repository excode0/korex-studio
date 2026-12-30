import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BUKAN COLOK", "EKUIVALEN PENUH"],
    "bab-2": ["80% SEHAT", "RATUSAN SIKLUS"],
    "bab-3": ["PANAS MUSUH", "CEPAT MENUA"],
    "bab-4": ["ESTIMASI SISTEM", "PANDUAN GANTI"],
    "vonis": ["SIKLUS BATERAI"],
    "sesudahnya": ["CEK KESEHATAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
