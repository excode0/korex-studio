import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Beverly Hills", "1989"],
    "bab-2": ["ditangkap", "pelecehan"],
    "bab-3": ["1996", "tanpa parole"],
    "bab-4": ["dokumenter", "evaluasi ulang"],
    "bab-5": ["2025", "parole berjalan"],
    "vonis": ["1996: seumur hidup. 2025: resentenced."],
    "sesudahnya": ["Dua jawaban pengadilan."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
