import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["5 CM", "TERBESAR DARAT"],
    "bab-2": ["MATA > OTAK", "FAKTA ANATOMI"],
    "bab-3": ["JAUH TAJAM", "PERINGATAN DINI"],
    "bab-4": ["TAK TERBANG", "MATA BESAR"],
    "vonis": ["MATA RAKSASA"],
    "sesudahnya": ["5 CM"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
