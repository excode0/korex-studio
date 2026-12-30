import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SOLITER SENDIRI", "TANPA RATU"],
    "bab-2": ["MANDIBULA KUAT", "GALERI KAYU"],
    "bab-3": ["SENGAT PALSU", "GERTAKAN SAJA"],
    "bab-4": ["GLOBAL KAYU", "SEMUA BENUA"],
    "vonis": ["GALERI"],
    "sesudahnya": ["SOLITER"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
