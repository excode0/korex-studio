import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["IKLAN GAIB", "CORREGGIO"],
    "bab-2": ["3 HILANG", "POLA SAMA"],
    "bab-3": ["1940", "MENGAKU"],
    "bab-4": ["1946", "GILA SEUMUR"],
    "vonis": ["3 KORBAN", "SEUMUR GILA"],
    "sesudahnya": ["1939–40"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
