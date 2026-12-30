import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["koma", "Pesanggrahan"],
    "bab-2": ["video", "ICU"],
    "bab-3": ["12 tahun", "pengadilan anak"],
    "bab-4": ["rehabilitasi", "kembali sekolah"],
    "vonis": ["Mario: 12 tahun."],
    "sesudahnya": ["Satu koma, satu republik belajar."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
