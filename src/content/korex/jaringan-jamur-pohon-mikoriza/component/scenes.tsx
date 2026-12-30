import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MIKORIZA", "URAT KEDUA"],
    "bab-2": ["GULA UNTUK JAMUR", "MINERAL UNTUK POHON"],
    "bab-3": ["DIPERDEBATKAN", "METAFORA HUTAN"],
    "bab-4": ["TERBUKTI SEBAGIAN", "TERBUKA"],
    "vonis": ["MIKORIZA"],
    "sesudahnya": ["JARINGAN BAWAH"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
