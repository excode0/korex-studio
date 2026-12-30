import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["DINGIN BERCAHAYA", "TANPA API"],
    "bab-2": ["LUCIFERIN + OKSIGEN", "CAHAYA DINGIN"],
    "bab-3": ["~100%", "VS PIJAR 10%"],
    "bab-4": ["POLA KEDEPAN", "BAHASA KAWIN"],
    "vonis": ["LUCIFERIN"],
    "sesudahnya": ["CAHAYA DINGIN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
