import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["60HZ", "STANDAR LAMA"],
    "bab-2": ["120HZ", "MULUS GANDA"],
    "bab-3": ["DAYA NAIK", "BATERAI TERASA"],
    "bab-4": ["ADAPTIF 1-120", "HEMAT DIAM"],
    "vonis": ["LTPO"],
    "sesudahnya": ["ADAPTIF"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
