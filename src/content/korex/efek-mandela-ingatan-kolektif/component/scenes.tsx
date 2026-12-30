import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BROOME ±2009", "2013"],
    "bab-2": ["REKONSTRUKTIF", "BUKAN REKAMAN"],
    "bab-3": ["SARAN", "KONFORMITAS"],
    "bab-4": ["MONOPOLI", "PERIKSA SUMBER"],
    "vonis": ["REKONSTRUKTIF", "VERIFIKASI"],
    "sesudahnya": ["CEK SUMBER"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
