import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SUPERPOSISI", "0 DAN 1"],
    "bab-2": ["ENTANGLEMENT", "EKSPONENSIAL"],
    "bab-3": ["INTERFERENSI", "SHOR 1994"],
    "bab-4": ["RUNTUH", "PROBABILISTIK"],
    "vonis": ["QUBIT", "EKSPONENSIAL"],
    "sesudahnya": ["DEKOHERENSI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
