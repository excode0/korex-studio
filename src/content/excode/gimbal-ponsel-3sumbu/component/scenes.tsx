import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TANGAN BERGETAR", "ALAMI MANUSIA"],
    "bab-2": ["GIROSKOP CEPAT", "UKUR TERUS"],
    "bab-3": ["LAWAN ARAH", "TIGA SUMBU"],
    "bab-4": ["MULUS MELUNCUR", "SINEMATIK AMATIR"],
    "vonis": ["GIMBAL"],
    "sesudahnya": ["STABIL"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
