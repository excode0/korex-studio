import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["CRAWLING", "TAUTAN KE TAUTAN"],
    "bab-2": ["INDEKS RAKSASA", "MILIDETIK"],
    "bab-3": ["RATUSAN SINYAL", "DETIK"],
    "bab-4": ["PAGERANK", "WARISAN TAUTAN"],
    "vonis": ["3 TAHAP"],
    "sesudahnya": ["INDEKS BESAR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
