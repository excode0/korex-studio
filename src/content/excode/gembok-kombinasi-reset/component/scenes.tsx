import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TIGA CAKRAM", "TAKIK TERSEMBUNYI"],
    "bab-2": ["PUTAR URUTAN", "ANGKA BENAR"],
    "bab-3": ["TAKIK SEJAJAR", "KAIT JATUH"],
    "bab-4": ["RESET SANDI", "ANGKA BARU"],
    "vonis": ["KOMBINASI"],
    "sesudahnya": ["TAKIK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
