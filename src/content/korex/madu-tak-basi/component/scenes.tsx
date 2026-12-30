import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MESIR KUNO", "RIBUAN TAHUN"],
    "bab-2": ["±17% AIR", "aw 0,6"],
    "bab-3": ["pH ASAM", "H2O2"],
    "bab-4": ["BERUBAH RASA", "NILAI AHLI"],
    "vonis": ["aw 0,6", "pH ASAM"],
    "sesudahnya": ["ANTIMIKROBA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
