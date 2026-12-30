import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PARUH SEPATU", "KANTUNG BESAR"],
    "bab-2": ["MEMATUNG DIAM", "BERJAM-JAM"],
    "bab-3": ["SERANG KILAT", "TELAN UTUH"],
    "bab-4": ["1,5 METER", "RAKSASA RAWA"],
    "vonis": ["SHOEBILL"],
    "sesudahnya": ["PARUH SEPATU"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
