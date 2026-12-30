import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["⅔ AIR MEMBEKU", "BERBULAN-BULAN"],
    "bab-2": ["GLUKOSA", "ANTI BEKU ALAMI"],
    "bab-3": ["JANTUNG BERDENYUT", "MUSIM SEMI"],
    "bab-4": ["VERTEBRATA", "PEMBEKU TOTAL"],
    "vonis": ["GLUKOSA", "CAIR LAGI"],
    "sesudahnya": ["KRIPROTEKSI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
