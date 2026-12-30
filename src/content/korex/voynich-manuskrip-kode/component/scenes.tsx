import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1400-AN", "±240 HAL"],
    "bab-2": ["Tumbuhan ASEPI", "GAMBAR ANEH"],
    "bab-3": ["NSA GAGAL", "KLAIM BERKALA"],
    "bab-4": ["Daring", "UNTUK UMUM"],
    "vonis": ["±240 HAL", "BELUM TERBACA"],
    "sesudahnya": ["TERBUKA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
