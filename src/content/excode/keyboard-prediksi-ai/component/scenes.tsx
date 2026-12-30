import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TEBAKAN BERUBAH", "SETIAP KATA"],
    "bab-2": ["DI PERANGKAT", "LOKAL SAJA"],
    "bab-3": ["PERSONALISASI", "GAYA SENDIRI"],
    "bab-4": ["KONTEKSTUAL", "BACA NIAT"],
    "vonis": ["PREDIKSI"],
    "sesudahnya": ["SARAN KATA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
