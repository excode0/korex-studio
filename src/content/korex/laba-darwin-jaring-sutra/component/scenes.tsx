import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SELEBAR SUNGAI", "JARING RAKSASA"],
    "bab-2": ["TERKUAT TERUKUR", "2010"],
    "bab-3": ["ATAS AIR", "JARING PENGHALANG"],
    "bab-4": ["KAMUFLASE KULIT", "SIANG HARI"],
    "vonis": ["SUTRA DARWIN"],
    "sesudahnya": ["CAEROSTRIS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
