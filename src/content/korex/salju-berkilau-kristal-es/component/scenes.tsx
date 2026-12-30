import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BERKILAU MENGEKOR", "LANGKAH KAKI"],
    "bab-2": ["FASET DATAR", "PANTUL CERMIN"],
    "bab-3": ["SUDUT BERUBAH", "MENCAPAI BARU"],
    "bab-4": ["SEGAR TERBAIK", "PAGI PERTAMA"],
    "vonis": ["KILAUAN SALJU"],
    "sesudahnya": ["GEMERLAP"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
