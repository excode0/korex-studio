import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SEL SERI", "TEGANGAN TOTAL"],
    "bab-2": ["2019", "860 VOLT"],
    "bab-3": ["LUMPUHKAN MANGSA", "BELA DIRI TINGGI"],
    "bab-4": ["ELEKTROLOKASI", "AIR KERUH"],
    "vonis": ["860 VOLT"],
    "sesudahnya": ["E. VOLTAI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
