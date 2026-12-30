import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1967–87", "20 TAHUN"],
    "bab-2": ["1994", "9 DI RUMAH"],
    "bab-3": ["1995", "SEBELUM ADIL"],
    "bab-4": ["1995", "10 VONIS"],
    "vonis": ["10 VONIS", "1995"],
    "sesudahnya": ["CROMWELL STREET"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
