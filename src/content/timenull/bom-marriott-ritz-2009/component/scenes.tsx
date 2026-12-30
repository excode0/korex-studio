import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["07.47", "dua hotel"],
    "bab-2": ["Noordin"],
    "bab-3": ["Temanggung", "tewas"],
    "bab-4": ["diadili", "motif"],
    "bab-5": ["aman", "standar baru"],
    "vonis": ["Jaringan divonis. Dalang tewas."],
    "sesudahnya": ["Tujuh menit yang mengubah keamanan hotel."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
