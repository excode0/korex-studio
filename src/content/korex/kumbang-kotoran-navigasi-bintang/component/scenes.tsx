import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["GULING LURUS", "JAUH KOMPETISI"],
    "bab-2": ["2013", "TOPI BUKTI"],
    "bab-3": ["PITA GALAKSI", "KOMPAS LANGIT"],
    "bab-4": ["PULANG LIANG", "SIKLUS HIDUP"],
    "vonis": ["BIMA SAKTI"],
    "sesudahnya": ["DUNG BEETLE"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
