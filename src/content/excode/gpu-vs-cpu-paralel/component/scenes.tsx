import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SEDIKIT INTI", "SANGAT CEPAT"],
    "bab-2": ["RIBUAN INTI", "PARALEL MASSAL"],
    "bab-3": ["2007 CUDA", "AI"],
    "bab-4": ["DUO", "SPESIALISASI"],
    "vonis": ["RIBUAN INTI", "PARALEL"],
    "sesudahnya": ["STRATEGIS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
