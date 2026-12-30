import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1799", "DIKIra PALSU"],
    "bab-2": ["ELEKTROResepSI", "AIR KERUH"],
    "bab-3": ["BERTELUR", "MENYUSUI"],
    "bab-4": ["JANTAN", "MUSIM KAWIN"],
    "vonis": ["MONOTREMATA", "LISTRIK"],
    "sesudahnya": ["CAMPURAN GEN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
