import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["10 DES 2026", "DUA MODEL"],
    "bab-2": ["<420 MS", "STREAMING"],
    "bab-3": ["2,6% WER", "TERUKUR"],
    "bab-4": ["1000 ISTILAH", "DOMINAN"],
    "vonis": ["<420 MS", "88 BAHASA"],
    "sesudahnya": ["WAKTU NYATA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
