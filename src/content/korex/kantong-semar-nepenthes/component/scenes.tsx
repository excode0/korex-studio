import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KANTONG KENDI", "BIBIR LICIN"],
    "bab-2": ["TERPEROSOK MASUK", "TAK BISA KELUAR"],
    "bab-3": ["CERNA ENZIM", "NITROGEN MANGSA"],
    "bab-4": ["RATUSAN SPESIES", "KERAGAMAN KANTONG"],
    "vonis": ["KANTONG"],
    "sesudahnya": ["NEPENTHES"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
