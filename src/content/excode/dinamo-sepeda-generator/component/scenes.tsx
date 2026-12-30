import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["ROLLER BAN", "PUTAR DINAMO"],
    "bab-2": ["INDUKSI", "FARADAY BERLAKU"],
    "bab-3": ["CEPAT TERANG", "IKUT KAYUHAN"],
    "bab-4": ["TANPA BATERAI", "KAYUH SENDIRI"],
    "vonis": ["DINAMO"],
    "sesudahnya": ["INDUKSI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
