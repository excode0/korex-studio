import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TITIPKAN TELUR", "KE KANTUNG JANTAN"],
    "bab-2": ["RATUSAN ANAK", "KANTUNG BERNUTRISI"],
    "bab-3": ["MINIATUR SEMPURNA", "LANGSUNG BERENANG"],
    "bab-4": ["SATU-SATUNYA", "TERBALIK"],
    "vonis": ["JANTAN HAMIL"],
    "sesudahnya": ["KANTUNG KHUSUS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
