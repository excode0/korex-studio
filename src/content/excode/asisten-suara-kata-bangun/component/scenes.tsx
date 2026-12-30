import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["DENGAR LOKAL", "FRASA PENENTU"],
    "bab-2": ["COCOK LOKAL", "ASISTEN BANGUN"],
    "bab-3": ["DIBUANG LOKAL", "TAK TERSIMPAN"],
    "bab-4": ["PALSU LANGKA", "KEMBALI TIDUR"],
    "vonis": ["WAKE WORD"],
    "sesudahnya": ["LOKAL DULU"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
