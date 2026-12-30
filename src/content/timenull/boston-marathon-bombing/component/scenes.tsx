import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["14.49", "264 terluka"],
    "bab-2": ["FBI", "Bauman"],
    "bab-3": ["Watertown", "lockdown"],
    "bab-4": ["vonis mati", "Mahkamah Agung"],
    "bab-5": ["Boston Strong", "berlari lagi"],
    "vonis": ["Vonis mati dipulihkan MA (2022)."],
    "sesudahnya": ["Garis finis yang sama."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
