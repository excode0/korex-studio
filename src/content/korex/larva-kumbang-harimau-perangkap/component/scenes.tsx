import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KERUCUT CURAM", "DINDING LICIN"],
    "bab-2": ["DI DASAR", "RAHANG TERBUKA"],
    "bab-3": ["SAMBAR CEPAT", "SERET KE BAWAH"],
    "bab-4": ["SELURUH DUNIA", "UNIVERSAL"],
    "vonis": ["PITFALL"],
    "sesudahnya": ["KERUCUT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
