import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KABAR BUNGA", "TARIAN LAPORAN"],
    "bab-2": ["SUDUT ARAB", "DURASI JARAK"],
    "bab-3": ["DIBACA ANTENA", "LANGSUNG TIBA"],
    "bab-4": ["1973", "NOBEL VON FRISCH"],
    "vonis": ["WAGGLE"],
    "sesudahnya": ["BAHASA GERAK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
