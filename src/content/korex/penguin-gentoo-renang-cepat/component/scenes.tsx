import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["36 KM/JAM", "TERCEPAT"],
    "bab-2": ["STREAMLINED", "SIRIP KUAT"],
    "bab-3": ["KEJAR MANGSA", "HINDAR PEMANGSA"],
    "bab-4": ["PARUH ORANYE", "DUA WAJAH"],
    "vonis": ["GENTOO"],
    "sesudahnya": ["36 KM/JAM"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
