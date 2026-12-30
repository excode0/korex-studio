import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["catatan tebusan", "US$118.000"],
    "bab-2": ["ruang bawah tanah", "autopsi"],
    "bab-3": ["DNA orang asing", "bukan tersangka"],
    "bab-4": ["terbuka", "tanpa dakwaan"],
    "vonis": ["Tidak ada terdakwa. Kasus terbuka."],
    "sesudahnya": ["Natal Boulder yang beku."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
