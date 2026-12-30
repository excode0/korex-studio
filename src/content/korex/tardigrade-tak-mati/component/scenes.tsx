import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["±1 MM", "8 KAKI"],
    "bab-2": ["TUBUH TUN", "METABOLISME BERHENTI"],
    "bab-3": ["2007 ORBIT", "HIDUP KEMBALI"],
    "bab-4": ["DASAR LAUT", "PUNCAK GUNUNG"],
    "vonis": ["TUN", "KRIPTOBIOSIS"],
    "sesudahnya": ["PROTEIN PELINDUNG"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
