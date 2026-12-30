import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["15.25", "Oslo"],
    "bab-2": ["Utøya", "69"],
    "bab-3": ["21 tahun", "preventif"],
    "bab-4": ["parole ditolak", "2022"],
    "bab-5": ["77 korban", "memorial"],
    "vonis": ["21 tahun — dapat diperpanjang seumur hidup."],
    "sesudahnya": ["Lonceng 22 Juli."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
