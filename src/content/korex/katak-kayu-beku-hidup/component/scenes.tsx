import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BEKU MEMATIKAN", "BAGI LAIN"],
    "bab-2": ["GLUKOSA DARAH", "ANTIGAS ALAMI"],
    "bab-3": ["JANTUNG STOP", "BERBULAN BEKU"],
    "bab-4": ["CAIR HIDUP", "PERTAMA BANGUN"],
    "vonis": ["TOLERANSI BEKU"],
    "sesudahnya": ["BEKU HIDUP"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
