import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TUMPUKAN KUBUS", "TANDA WILAYAH"],
    "bab-2": ["SEGMEN ELASTIS", "TEKANAN RITMIS"],
    "bab-3": ["SATU-SATUNYA", "KUBUS ALAMI"],
    "bab-4": ["BAHASA BAU", "BATAS WILAYAH"],
    "vonis": ["KUBUS"],
    "sesudahnya": ["UNIK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
