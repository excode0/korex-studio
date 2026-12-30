import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["LIK WELI", "LANGKA"],
    "bab-2": ["LANGKA", "TERSEMBUNYI"],
    "bab-3": ["2026", "3 BUKTI"],
    "bab-4": ["BIBIR ORANYE", "LIK WELI"],
    "vonis": ["2026", "SPESIES BARU"],
    "sesudahnya": ["TERUS DITEMUKAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
