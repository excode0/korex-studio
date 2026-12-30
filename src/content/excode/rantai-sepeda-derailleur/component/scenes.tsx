import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BERTINGKAT GIR", "UKURAN BERUBAH"],
    "bab-2": ["DORONG SAMPING", "PINDAH MULUS"],
    "bab-3": ["GIR BESAR", "RINGAN MENANJAK"],
    "bab-4": ["GIR KECIL", "JAUH MELAJU"],
    "vonis": ["DERAILLEUR"],
    "sesudahnya": ["RANTAI GIR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
