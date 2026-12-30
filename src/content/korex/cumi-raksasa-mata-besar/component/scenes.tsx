import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["27 CM", "REKOR HEWAN"],
    "bab-2": ["FOTON LANGKA", "KUMPUL MAKSIMUM"],
    "bab-3": ["LENSA TUNGGAL", "EFISIEN GELAP"],
    "bab-4": ["TERBESAR", "INVERTEBRATA"],
    "vonis": ["MATA RAKSASA"],
    "sesudahnya": ["ARCHITEUTHIS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
