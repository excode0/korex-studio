import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TERAPUNG", "PERUT PERAHU"],
    "bab-2": ["PEGANG TANGAN", "ANTI HANYUT"],
    "bab-3": ["ANAK DI PERUT", "AMAN MENGAPUNG"],
    "bab-4": ["RAKIT BESAR", "TIDUR KELOMPOK"],
    "vonis": ["PEGANG TANGAN"],
    "sesudahnya": ["RAKIT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
