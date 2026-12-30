import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TUMBUH KEMBALI", "BERTAHAP"],
    "bab-2": ["POTONGAN HIDUP", "INDIVIDU BARU"],
    "bab-3": ["BLASTEMA", "DIFERENSIASI"],
    "bab-4": ["PERTAHANAN", "LENTUR"],
    "vonis": ["REGENERASI", "BLASTEMA"],
    "sesudahnya": ["BLASTEMA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
