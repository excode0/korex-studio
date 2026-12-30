import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1974", "KATA KERJA"],
    "bab-2": ["INGATAN PALSU", "DIKETAHUI"],
    "bab-3": ["MISINFORMASI", "REKAMAN BERUBAH"],
    "bab-4": ["HUKUM", "PRAKTIK TERBAIK"],
    "vonis": ["1974", "LOFTUS"],
    "sesudahnya": ["TANPA SUGESTI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
