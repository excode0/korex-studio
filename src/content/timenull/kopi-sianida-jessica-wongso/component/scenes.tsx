import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["sianida", "tiga puluh menit"],
    "bab-2": ["sianida", "cangkir"],
    "bab-3": ["CCTV", "dituang"],
    "bab-4": ["toksikologi", "berselisih"],
    "bab-5": ["20 tahun", "berencana"],
    "bab-6": ["ditolak", "tetap"],
    "vonis": ["20 tahun, inkrah."],
    "sesudahnya": ["Pelajaran bukti."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
