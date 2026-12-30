import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PUTIH PALSU", "RAMBUT BENING"],
    "bab-2": ["TABUNG BERONGGA", "HAMBUR CAHAYA"],
    "bab-3": ["KULIT HITAM", "SERAP PANAS"],
    "bab-4": ["KAMUFLASE BERBURU", "GANDA FUNGSI"],
    "vonis": ["TRANSPARAN"],
    "sesudahnya": ["KULIT HITAM"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
