import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["9 HARI", "APRIL 2026"],
    "bab-2": ["SISI JAUH", "TERPUTUS"],
    "bab-3": ["ORION", "MINIBUS"],
    "bab-4": ["UJI SISTEM", "SELANJUTNYA"],
    "vonis": ["9 HARI", "SISI JAUH"],
    "sesudahnya": ["MENUJU DARAT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
