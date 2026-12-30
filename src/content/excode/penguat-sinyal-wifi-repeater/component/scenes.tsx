import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["ZONA MATI", "SINYAL HILANG"],
    "bab-2": ["TERIMA KLIEN", "DARI ROUTER UTAMA"],
    "bab-3": ["PANCAR ULANG", "DAYA SENDIRI"],
    "bab-4": ["SALAH TEMPAT", "GAGAL PERLUASAN"],
    "vonis": ["REPEATER"],
    "sesudahnya": ["JEMBATAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
