import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MAGNETRON", "BUKAN ELEMEN PANAS"],
    "bab-2": ["PUTAR MOLEKUL", "KALOR GESEKAN"],
    "bab-3": ["DARI DALAM", "CEPAT MERATA"],
    "bab-4": ["PITA ISM", "GLOBAL SERAGAM"],
    "vonis": ["MAGNETRON"],
    "sesudahnya": ["2,45 GHZ"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
