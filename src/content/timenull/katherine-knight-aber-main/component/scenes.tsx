import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["RIWAYAT KEKERASAN", "ABERMAIN"],
    "bab-2": ["2000", "DITEMUKAN"],
    "bab-3": ["2001", "AKU BERSALAH"],
    "bab-4": ["TANPA BEBAS", "AUSTRALIA"],
    "vonis": ["1 KORBAN", "TANPA BEBAS"],
    "sesudahnya": ["2000"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
