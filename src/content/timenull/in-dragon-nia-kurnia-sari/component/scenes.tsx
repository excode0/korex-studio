import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2024", "HILANG 2 HARI"],
    "bab-2": ["8 SEP 2024", "19 SEP TANGKAP"],
    "bab-3": ["5 AGU 2025", "VONIS MATI"],
    "bab-4": ["BANDING", "BELUM INKRAH"],
    "vonis": ["VONIS MATI", "BANDING"],
    "sesudahnya": ["PANTAU BANDING"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
