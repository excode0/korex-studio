import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["4 PULAU BESAR", "RATUSAN PULAU KECIL"],
    "bab-2": ["CORAL TRIANGLE", "EPISENTRUM LAUT"],
    "bab-3": ["1.500+ SPESIES IKAN", "±¼ DUNIA"],
    "bab-4": ["SEGITIGA KARANG", "ARUS NUTRIEN"],
    "vonis": ["1.500+ SPESIES", "TERLUAS"],
    "sesudahnya": ["SPESIES BARU"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
