import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["DES 2026", "WEBCAM"],
    "bab-2": ["4/5 KLAIM", "10 TEBAKAN"],
    "bab-3": ["BELUM TERBIT", "4 DIGIT SAJA"],
    "bab-4": ["PRIVASI", "KEWASPADAAN"],
    "vonis": ["KLAIM", "BELUM TERVERIFIKASI"],
    "sesudahnya": ["TUNGGU PAPER"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
