import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1979", "SAN DIEGO"],
    "bab-2": ["1979", "KUTIPAN SENIN"],
    "bab-3": ["1980", "25-SEUMUR"],
    "bab-4": ["DITOLAK BERKALI", "HINGGA KINI"],
    "vonis": ["25-SEUMUR HIDUP"],
    "sesudahnya": ["1979"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
