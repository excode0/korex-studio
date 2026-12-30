import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["10^-21 M", "100 MILYAR X"],
    "bab-2": ["LHC", "CERN"],
    "bab-3": ["TEORI", "BELUM TERBUKTI"],
    "bab-4": ["BBC 2026", "TERKECIL"],
    "vonis": ["ZEPTO", "2026"],
    "sesudahnya": ["ANALISIS LANJUT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
