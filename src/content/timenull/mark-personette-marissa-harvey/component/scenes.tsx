import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1978", "SUTRO HEIGHTS"],
    "bab-2": ["PROFIL DNA", "TANPA NAMA"],
    "bab-3": ["2021", "SAMPAH DNA"],
    "bab-4": ["47 TAHUN", "2025"],
    "vonis": ["TERVONIS", "47 TAHUN"],
    "sesudahnya": ["PENJATUHAN PIDANA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
