import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["LAUT DALAM", "KERABAT HIU"],
    "bab-2": ["MATA REFLEKTIF", "ADAPTASI"],
    "bab-3": ["2026", "SPESIES BARU"],
    "bab-4": ["BELUM TERDESKRIPSI", "JUTAAN"],
    "vonis": ["2026", "CHIMAERA"],
    "sesudahnya": ["TERUS DITEMUKAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
