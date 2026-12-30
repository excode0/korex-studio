import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SEBESAR GOLF", "CINCIN BIRU"],
    "bab-2": ["RIBUAN KALI", "SIANIDA LEMAH"],
    "bab-3": ["NYALA TERANG", "PERINGATAN JUJUR"],
    "bab-4": ["TANPA PENAWAR", "VENTILASI DARURAT"],
    "vonis": ["TETRODOTOKSIN"],
    "sesudahnya": ["BIRU ELEKTRIK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
