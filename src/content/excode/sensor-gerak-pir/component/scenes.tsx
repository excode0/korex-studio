import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PASIF TOTAL", "HANYA MENERIMA"],
    "bab-2": ["LENSA FRESNEL", "ZONA BANYAK"],
    "bab-3": ["BERGERAK PICU", "LAMPU NYALA"],
    "bab-4": ["DIAM MATI", "HEMAT OTOMATIS"],
    "vonis": ["PIR"],
    "sesudahnya": ["SENSOR GERAK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
