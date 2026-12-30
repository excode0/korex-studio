import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SERAGAM", "TIGER CAT"],
    "bab-2": ["5 SPESIES", "GENETIK"],
    "bab-3": ["DIPECAH", "KONSERVASI"],
    "bab-4": ["KRIPTIK", "GENETIK"],
    "vonis": ["5 SPESIES", "GENETIK"],
    "sesudahnya": ["KONSERVASI TERPISAH"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
