import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1972", "BERULANG"],
    "bab-2": ["1988–90", "ROCHESTER"],
    "bab-3": ["10 DIAKUI", "250 TAHUN"],
    "bab-4": ["2008", "63 TAHUN"],
    "vonis": ["250 TAHUN", "1990"],
    "sesudahnya": ["1990"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
