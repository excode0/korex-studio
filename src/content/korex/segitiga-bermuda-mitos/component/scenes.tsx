import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1964", "GADDIS"],
    "bab-2": ["TIDAK ANOMAL", "ANALISIS ASURANSI"],
    "bab-3": ["BADAI TROPIS", "ARUS KUAT"],
    "bab-4": ["BUDAYA POP", "BUKAN DATA"],
    "vonis": ["1964", "TIDAK ANOMAL"],
    "sesudahnya": ["DATA LEBIH DULU"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
