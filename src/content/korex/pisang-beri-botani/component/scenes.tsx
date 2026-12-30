import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["OVARIUM TUNGGAL", "PISANG = BERRY"],
    "bab-2": ["RESEPTAKEL", "ACHENE"],
    "bab-3": ["ANGGUR", "TOMAT"],
    "bab-4": ["DUA DEFINISI", "KONTEKS"],
    "vonis": ["BERRY SEJATI", "BUKAN BERRY"],
    "sesudahnya": ["DUA KAMUS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
