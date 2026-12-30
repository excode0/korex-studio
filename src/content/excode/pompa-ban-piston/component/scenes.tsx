import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TARIK MASUK", "UDARA MASUK SILINDER"],
    "bab-2": ["DORONG MAMPAT", "TEKANAN NAIK"],
    "bab-3": ["KLEP BUKA", "SEARAH MASUK"],
    "bab-4": ["AYUNAN BERULANG", "JADI KERAS"],
    "vonis": ["PISTON"],
    "sesudahnya": ["KOMPRESI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
