import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SENYUM ABADI", "DI SETIAP FOTO"],
    "bab-2": ["TULANG TETAP", "LENGKUNG PERMANEN"],
    "bab-3": ["BUKAN BAHAGIA", "INDIKATOR KELIRU"],
    "bab-4": ["PROYEKSI MANUSIA", "BACA ANATOMI"],
    "vonis": ["SENYUM PALSU"],
    "sesudahnya": ["RAHANG LENGKUNG"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
