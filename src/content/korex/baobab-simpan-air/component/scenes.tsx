import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BOTOL RAKSASA", "PROFIL KHAS"],
    "bab-2": ["RIBUAN LITER", "TERSIMPAN BATANG"],
    "bab-3": ["GUGUR DAUN", "HEMAT TOTAL"],
    "bab-4": ["RIBUAN TAHUN", "MONUMEN HIDUP"],
    "vonis": ["BOTOL AIR"],
    "sesudahnya": ["BAOBAB"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
