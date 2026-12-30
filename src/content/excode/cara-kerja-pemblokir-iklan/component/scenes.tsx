import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["EASYLIST", "Pola URL DILARANG"],
    "bab-2": ["SEBELUM UNDUH", "DIBATALKAN LOKAL"],
    "bab-3": ["BLOKIR JARINGAN", "SEMBUNYI KOSMETIK"],
    "bab-4": ["DETEKSI BLOKIR", "EVOLUSI PASANGAN"],
    "vonis": ["FILTER LIST"],
    "sesudahnya": ["EASYLIST"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
