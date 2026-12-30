import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["DI UJUNG", "UNIK TOTAL"],
    "bab-2": ["MENCIUM TANAH", "MATA KECIL"],
    "bab-3": ["SENTUH + BAU", "PARUH INDERA"],
    "bab-4": ["MALAM SEJATI", "TAK ADA DUANYA"],
    "vonis": ["KIWI"],
    "sesudahnya": ["PENCIUMAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
