import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TIPUAN MEDIS", "BERTAHUN-TAHUN"],
    "bab-2": ["2015", "SPRINGFIELD"],
    "bab-3": ["2016", "10 TAHUN"],
    "bab-4": ["2023", "BEBAS"],
    "vonis": ["10 TAHUN", "BEBAS"],
    "sesudahnya": ["2023"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
