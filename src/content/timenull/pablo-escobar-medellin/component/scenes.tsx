import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["kokain", "Medellín"],
    "bab-2": ["Galán", "1989"],
    "bab-3": ["Avianca 203", "110 tewas"],
    "bab-4": ["La Catedral", "kabur"],
    "bab-5": ["2 Desember 1993", "Medellín"],
    "vonis": ["Tewas diburu. Tidak pernah divonis."],
    "sesudahnya": ["Medellín belajar hidup."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
