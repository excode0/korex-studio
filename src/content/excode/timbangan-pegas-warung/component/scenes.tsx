import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["GANTUNG DAGANGAN", "PEGAS TERTARIK"],
    "bab-2": ["REGANG GERAK", "JARUM BERPUTAR"],
    "bab-3": ["HUKUM HOOKE", "SEBANDING LURUS"],
    "bab-4": ["TANPA BATERAI", "MEKANIS MURNI"],
    "vonis": ["PEGAS"],
    "sesudahnya": ["DIAL"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
