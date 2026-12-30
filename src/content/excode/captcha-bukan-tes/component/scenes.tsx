import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TES TURING", "ANTI BOT"],
    "bab-2": ["LABEL GAMBAR", "TRAINING DATA"],
    "bab-3": ["SKOR RISIKO", "TAK TERLIHAT"],
    "bab-4": ["PERLOMBAAN", "TERUS BERJALAN"],
    "vonis": ["CMU", "reCAPTCHA"],
    "sesudahnya": ["TANPA GAMBAR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
