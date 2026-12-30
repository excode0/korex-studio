import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PUTIH = SEMUA WARNA", "SPEKTRUM"],
    "bab-2": ["PANGKAT EMPAT", "BIRU TERSEBAR"],
    "bab-3": ["UNGU VS BIRU", "MATA KITA"],
    "bab-4": ["JALAN PANJANG", "MERAH DOMINAN"],
    "vonis": ["RAYLEIGH", "PANGKAT EMPAT"],
    "sesudahnya": ["1871"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
