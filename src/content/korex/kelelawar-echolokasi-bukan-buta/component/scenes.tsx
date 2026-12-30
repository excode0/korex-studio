import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MITOS", "MATA BERFUNGSI"],
    "bab-2": ["20–100 KHZ", "ULTRASONIK"],
    "bab-3": ["GEMA", "PETA SONAR"],
    "bab-4": ["DUA SISTEM", "KAYA INDRA"],
    "vonis": ["ECHOLOKASI", "20–100 KHZ"],
    "sesudahnya": ["SONAR ALAMI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
