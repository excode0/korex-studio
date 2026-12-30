import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SUHU NAIK", "KOMPRESOR BANGUN"],
    "bab-2": ["DENGUNG KERJA", "SIKLUS AKTIF"],
    "bab-3": ["KLIK MATI", "BATAS BAWAH"],
    "bab-4": ["SIKLUS TERUS", "TANDA VITAL"],
    "vonis": ["SIKLUS KULKAS"],
    "sesudahnya": ["DENGUNG"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
