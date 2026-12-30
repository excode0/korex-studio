import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1972–76", "HOTEL ASIA"],
    "bab-2": ["1984", "GOA INDIA"],
    "bab-3": ["2010", "SEUMUR NEPAL"],
    "bab-4": ["2022", "BEBAS PRANCIS"],
    "vonis": ["1 VONIS", "BEBAS 2022"],
    "sesudahnya": ["1972–2022"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
