import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SIARAN PERIODIK", "PENGENAL BERUBAH"],
    "bab-2": ["LAPOR TERENKRIPSI", "ANONIM DUA ARAH"],
    "bab-3": ["HANYA PEMILIK", "BUKA PETA"],
    "bab-4": ["DILARANG MENGINTAI", "PERINGATAN SISTEM"],
    "vonis": ["FIND MY"],
    "sesudahnya": ["ANONIM"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
