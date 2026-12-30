import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SEARAHTKAN DULU", "DC TINGGI KASAR"],
    "bab-2": ["POTONG CEPAT", "FERIT MUNGIL"],
    "bab-3": ["ATUR BALIK", "STABIL NOMINAL"],
    "bab-4": ["RINGAN DINGIN", "EFISIEN TINGGI"],
    "vonis": ["SMPS"],
    "sesudahnya": ["FERIT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
