import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1989–93", "NEW YORK"],
    "bab-2": ["1993", "DI MOBIL"],
    "bab-3": ["17 DIAKUI", "9 RESMI"],
    "bab-4": ["200+ TAHUN", "1994"],
    "vonis": ["17 DIAKUI", "9 RESMI"],
    "sesudahnya": ["1993"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
