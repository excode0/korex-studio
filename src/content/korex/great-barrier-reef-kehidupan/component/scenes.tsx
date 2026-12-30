import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2.300+ KM", "2.900 TERUMBU"],
    "bab-2": ["POLIP", "KERANGKA KAPUR"],
    "bab-3": ["RIBUAN SPESIES", "DITEMUKAN TERUS"],
    "bab-4": ["PEMUCIH AN", "ALGA HILANG"],
    "vonis": ["2.300 KM", "UNESCO 1981"],
    "sesudahnya": ["1981 UNESCO"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
