import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["6.000 KM", "EUROPA SELATAN"],
    "bab-2": ["KERABAT", "TANPA KONFLIK"],
    "bab-3": ["ARGENTINA", "AGRESIF"],
    "bab-4": ["INVASIF", "DOMINAN"],
    "vonis": ["6.000 KM", "SUPERKOLONI"],
    "sesudahnya": ["PETAKAN GENETIK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
