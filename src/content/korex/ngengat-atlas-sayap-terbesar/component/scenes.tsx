import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["30 CM", "TERBESAR NGENGAT"],
    "bab-2": ["KEPALA PALSU", "TAKUT PREDATOR"],
    "bab-3": ["TANPA MULUT", "HANYA SEMINGGU"],
    "bab-4": ["LARVA RAKSASA", "TABUNGAN LEMAK"],
    "vonis": ["30 CM"],
    "sesudahnya": ["ATLAS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
