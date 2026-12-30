import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["3,6 METER", "TERBESAR SEJARAH"],
    "bab-2": ["TANPA PREDATOR", "PULAU TERISOLASI"],
    "bab-3": ["DIBURU MANUSIA", "BEBERAPA ABAD"],
    "bab-4": ["PUNAH TOTAL", "ABAD 15"],
    "vonis": ["PUNAH TOTAL"],
    "sesudahnya": ["3,6 METER"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
