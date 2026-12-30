import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SAMOSIR", "DANAU DI ATAS PULAU"],
    "bab-2": ["±74.000 TAHUN", "VEI 8"],
    "bab-3": ["100 KM", "1.100+ KM²"],
    "bab-4": ["RATUSAN METER", "MASIH AKTIF"],
    "vonis": ["DANAU KALDERA", "TERLUAS DI DUNIA"],
    "sesudahnya": ["DANAU KALDERA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
