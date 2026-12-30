import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2 TITIK + 1 GARIS", "WAJAH SEMU"],
    "bab-2": ["FFA", "fMRI"],
    "bab-3": ["SALAH POSITIF", "LEBIH AMAN"],
    "bab-4": ["MAN IN THE MOON", "BUDAYA"],
    "vonis": ["FFA", "SALAH POSITIF"],
    "sesudahnya": ["WAJAH PRODUK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
