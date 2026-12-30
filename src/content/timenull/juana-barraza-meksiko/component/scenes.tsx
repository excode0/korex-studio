import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MENYAMAR", "PETUGAS RESMI"],
    "bab-2": ["POLA LUKA", "TERHUBUNG"],
    "bab-3": ["2006", "16 VONIS"],
    "bab-4": ["DUGAAN LEBIH", "759 TAHUN"],
    "vonis": ["16 VONIS", "759 TAHUN"],
    "sesudahnya": ["2006"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
