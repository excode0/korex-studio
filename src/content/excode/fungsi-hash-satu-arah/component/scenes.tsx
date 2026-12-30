import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["256 BIT", "64 HEKS"],
    "bab-2": ["AVALANCHE", "TOTAL BERUBAH"],
    "bab-3": ["MUDAH MAJU", "SULIT MUNDUR"],
    "bab-4": ["INTEGRITAS", "KATA SANDI"],
    "vonis": ["SHA-256", "SATU ARAH"],
    "sesudahnya": ["SHA-1 PENSIUN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
