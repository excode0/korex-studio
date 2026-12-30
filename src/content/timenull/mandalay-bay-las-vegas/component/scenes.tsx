import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["22.05", "lantai 32"],
    "bab-2": ["91 detik", "867"],
    "bab-3": ["bunuh diri", "suite"],
    "bab-4": ["tanpa motif", "laporan"],
    "bab-5": ["Strip redup", "91 detik"],
    "vonis": ["Pelaku tewas. Motif: tidak resmi ditemukan."],
    "sesudahnya": ["91 detik di Strip."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
