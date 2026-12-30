import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["ARGONNE", "TERKEPUNG"],
    "bab-2": ["40 KM", "TERLUKA"],
    "bab-3": ["194 ORANG", "TERSELAMATKAN"],
    "bab-4": ["MEDALI PERANG", "ABADI"],
    "vonis": ["CHER AMI"],
    "sesudahnya": ["MERPATI POS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
