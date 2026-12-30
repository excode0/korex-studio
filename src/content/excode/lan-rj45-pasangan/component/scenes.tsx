import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["EMPAT PASANG", "TERPILIN RAPAT"],
    "bab-2": ["DIFERENSIAL BACA", "BISING HAPUS"],
    "bab-3": ["KLIK KUNCI", "TERHUBUNG SEMPURNA"],
    "bab-4": ["KATEGORI TINGGI", "GIGABIT CEPAT"],
    "vonis": ["TWISTED PAIR"],
    "sesudahnya": ["RJ45"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
