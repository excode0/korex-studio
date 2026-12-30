import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["RIBUAN KM", "KE MEKSIKO"],
    "bab-2": ["4 GENERASI", "SILIH BERGANTI"],
    "bab-3": ["KOMPAS MATAHARI", "PETA MAGNETIK"],
    "bab-4": ["PULANG UTARA", "DAUR TAHUNAN"],
    "vonis": ["MIGRASI MONARCH"],
    "sesudahnya": ["RIBUAN KM"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
