import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["±3,8 CM/THN", "SEPERTI KUKU"],
    "bab-2": ["REM PASANG", "HARI MEMANJANG"],
    "bab-3": ["TRANSFER", "ORBIT NAIK"],
    "bab-4": ["LASER", "PRESISI CM"],
    "vonis": ["±3,8 CM", "SEJAK 1969"],
    "sesudahnya": ["PRESISI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
