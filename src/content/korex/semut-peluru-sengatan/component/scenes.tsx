import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["3 CM", "SEMUT RAKSASA"],
    "bab-2": ["SKALA SCHMIDT", "PUNCAK NYERI"],
    "bab-3": ["24 JAM", "DENYUT NYERI"],
    "bab-4": ["RITUAL SUKU", "SARUNG SEMUT"],
    "vonis": ["PARAPONERA"],
    "sesudahnya": ["TERNYERI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
