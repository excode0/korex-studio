import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["5 CM", "SEBESAR KOLIBRI"],
    "bab-2": ["GREEN RIVER", "FOSIL UTUH"],
    "bab-3": ["EOsen HANGAT", "ANTARBENUA"],
    "bab-4": ["PUNAH TOTAL", "IKLIM MENENTUKAN"],
    "vonis": ["TITANOMYRMA"],
    "sesudahnya": ["5 CM"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
