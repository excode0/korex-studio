import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["10 KORBAN", "4 BULAN"],
    "bab-2": ["1979", "BELLINGHAM"],
    "bab-3": ["IMUNISASI", "1983"],
    "bab-4": ["2002", "SEUMUR HIDUP"],
    "vonis": ["2 SEUMUR HIDUP", "10 KORBAN"],
    "sesudahnya": ["PRESIDEN FORENSIK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
