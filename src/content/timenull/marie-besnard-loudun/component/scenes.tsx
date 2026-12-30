import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1927–50", "LOUDUN"],
    "bab-2": ["1949", "DITANGKAP"],
    "bab-3": ["3 SIDANG", "AHLI BERTENTANGAN"],
    "bab-4": ["1961", "BEBAS PENUH"],
    "vonis": ["BEBAS PENUH", "3 SIDANG"],
    "sesudahnya": ["1961"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
