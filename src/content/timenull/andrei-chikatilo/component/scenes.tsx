import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["12 TAHUN", "52 KORBAN"],
    "bab-2": ["GOLONGAN LANGKA", "FORENSIK"],
    "bab-3": ["1990", "STASIUN"],
    "bab-4": ["1992 VONIS", "1994"],
    "vonis": ["52 KORBAN", "1994"],
    "sesudahnya": ["REFORMASI FORENSIK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
