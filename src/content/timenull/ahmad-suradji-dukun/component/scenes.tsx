import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["DUKUN", "1986–97"],
    "bab-2": ["1997", "DICURIGAI"],
    "bab-3": ["42 DIAKUI", "DELI SERDANG"],
    "bab-4": ["2008", "EKSEKUSI"],
    "vonis": ["42 DIAKUI", "EKSEKUSI"],
    "sesudahnya": ["1997"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
