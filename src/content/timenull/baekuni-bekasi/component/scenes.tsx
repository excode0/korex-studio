import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1988–96", "BEKASI"],
    "bab-2": ["9 KORBAN", "MODUS SAMA"],
    "bab-3": ["VONIS MATI", "INDONESIA"],
    "bab-4": ["2010", "EKSEKUSI"],
    "vonis": ["9 KORBAN", "EKSEKUSI"],
    "sesudahnya": ["1988–2010"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
