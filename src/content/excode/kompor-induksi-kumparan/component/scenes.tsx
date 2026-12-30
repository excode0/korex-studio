import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KACA DINGIN", "TANPA ELEMEN"],
    "bab-2": ["MEDAN CEPAT", "TEMBUS KACA"],
    "bab-3": ["EDDY PANCI", "PANAS SENDIRI"],
    "bab-4": ["FEROMAGNETIK SAJA", "SYARAT PANCI"],
    "vonis": ["INDUKSI"],
    "sesudahnya": ["KUMPARAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
