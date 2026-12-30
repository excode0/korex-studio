import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1977", "DICULIK"],
    "bab-2": ["7 TAHUN", "SEKAPAN PANJANG"],
    "bab-3": ["1984", "LOLOS"],
    "bab-4": ["1985", "104 TAHUN"],
    "vonis": ["104 TAHUN", "1985"],
    "sesudahnya": ["1984"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
