import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KAKI RAKSASA", "LOMPAT DEPAN"],
    "bab-2": ["TRIPOD EKOR", "PENOPANG BADAN"],
    "bab-3": ["MUSTAHIL MUNDUR", "PUTAR UTUH"],
    "bab-4": ["LAMBANG NASIONAL", "SIMBOL MAJU"],
    "vonis": ["TAK MUNDUR"],
    "sesudahnya": ["LOMPAT MAJU"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
