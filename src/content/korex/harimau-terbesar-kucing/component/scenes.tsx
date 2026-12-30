import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["3 METER", "TERBESAR KUCING"],
    "bab-2": ["LORENG UNIK", "SEPERTI SIDIK JARI"],
    "bab-3": ["SOLITER MALAM", "SERGAP SENDIRI"],
    "bab-4": ["MENYUSUT LIAR", "PERLINDUNGAN KETAT"],
    "vonis": ["TERBESAR"],
    "sesudahnya": ["LORENG"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
