import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["GRID ELEKTRODA", "KAPASITANSI"],
    "bab-2": ["BARIS-KOLOM", "KOORDINAT"],
    "bab-3": ["2007", "MULTITOUCH"],
    "bab-4": ["SARUNG TANGAN", "KONDUKTIF"],
    "vonis": ["2007", "KAPASITIF"],
    "sesudahnya": ["STYLUS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
