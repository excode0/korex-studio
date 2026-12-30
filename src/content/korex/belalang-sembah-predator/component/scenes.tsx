import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["POSE BERDOA", "KAMUFLASE SEMPURNA"],
    "bab-2": ["MATA SEGITIGA", "NILAI JARAK"],
    "bab-3": ["MILIDETIK SAMBAR", "KUNCI DURI"],
    "bab-4": ["DIAM BERJAM", "SABAR PENYERGAP"],
    "vonis": ["SAMBARAN"],
    "sesudahnya": ["MANTIS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
