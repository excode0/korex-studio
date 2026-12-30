import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["LENGKUNG MIKRO", "TAK TERLIHAT"],
    "bab-2": ["REGANG KAWAT", "RESISTANSI BERUBAH"],
    "bab-3": ["PRESISI GRAM", "MIKRO JADI ANGKA"],
    "bab-4": ["KALIBRASI PABRIK", "JUJUR GRAM"],
    "vonis": ["STRAIN GAUGE"],
    "sesudahnya": ["LOAD CELL"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
