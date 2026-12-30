import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TUN KERING", "METABOLISME STOP"],
    "bab-2": ["2007–08", "VAKUM ORBIT"],
    "bab-3": ["SELAMAT BANYAK", "BEREPRODUKSI LAGI"],
    "bab-4": ["PALING TANGGUH", "MIKROSKOPIS"],
    "vonis": ["TARDIGRADE"],
    "sesudahnya": ["KRIPTOBIOSIS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
