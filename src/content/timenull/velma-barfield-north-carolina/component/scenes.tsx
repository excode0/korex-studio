import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1974–78", "LANSIA KERABAT"],
    "bab-2": ["1978", "DITANGKAP"],
    "bab-3": ["1980", "VONIS MATI"],
    "bab-4": ["1984", "KAMAR GAS"],
    "vonis": ["EKSEKUSI", "1984"],
    "sesudahnya": ["1984"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
