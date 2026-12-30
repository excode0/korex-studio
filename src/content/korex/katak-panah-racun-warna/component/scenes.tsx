import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["WARNA PERINGATAN", "APOSEMATIK"],
    "bab-2": ["DARI DIET", "BUKAN BAWAAN"],
    "bab-3": ["DI PENANGKARAN", "RACUN HILANG"],
    "bab-4": ["KATAK EMAS", "PALING BERACUN"],
    "vonis": ["APOSEMATIK"],
    "sesudahnya": ["WARNA HIDUP"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
