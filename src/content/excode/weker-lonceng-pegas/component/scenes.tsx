import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PUTAR MANUAL", "PEGAS TEGANG"],
    "bab-2": ["LEPAS TURUN", "ATUR TERATUR"],
    "bab-3": ["PALU LEPAS", "DERING KERAS"],
    "bab-4": ["TANPA LISTRIK", "MEKANIS MURNI"],
    "vonis": ["PEGAS"],
    "sesudahnya": ["LONCENG"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
