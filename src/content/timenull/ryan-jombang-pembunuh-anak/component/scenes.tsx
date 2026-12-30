import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["JANJI PALSU", "JOMBANG"],
    "bab-2": ["2008", "TERHUBUNG"],
    "bab-3": ["VONIS MATI", "BERJENJANG"],
    "bab-4": ["2015", "EKSEKUSI"],
    "vonis": ["BELASAN KORBAN", "EKSEKUSI"],
    "sesudahnya": ["2008–15"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
