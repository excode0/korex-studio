import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SELESAI TONTON", "LEWAT = TOLAK"],
    "bab-2": ["COLD START", "CEPAT BELAJAR"],
    "bab-3": ["UJI KECIL", "DIPERLUAS"],
    "bab-4": ["KOTAK HITAM", "BOBOT RAHASIA"],
    "vonis": ["SINYAL", "INTERAKSI"],
    "sesudahnya": ["STANDAR BARU"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
