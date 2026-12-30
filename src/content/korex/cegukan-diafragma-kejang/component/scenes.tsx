import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["DIAFRAGMA", "KEJANG"],
    "bab-2": ["GLOTIS", "BUNYI HIK"],
    "bab-3": ["<48 JAM", "PERGI SENDIRI"],
    "bab-4": ["PERSISTEN", "EVALUASI"],
    "vonis": ["48 JAM", "DIAFRAGMA"],
    "sesudahnya": ["RITME KEMBALI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
