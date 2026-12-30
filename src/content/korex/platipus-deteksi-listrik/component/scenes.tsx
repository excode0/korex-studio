import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MATA TERTUTUP", "PARUH BEKERJA"],
    "bab-2": ["MEDAN LISTRIK", "TERDETEKSI"],
    "bab-3": ["SENSOR GANDA", "SATU ORGAN"],
    "bab-4": ["BERTELUR MENYUSUI", "UNIK TOTAL"],
    "vonis": ["ELEKTROSENSOR"],
    "sesudahnya": ["PLATIPUS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
