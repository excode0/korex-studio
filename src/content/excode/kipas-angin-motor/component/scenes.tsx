import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MEDAN PUTAR", "STATOR AKTIF"],
    "bab-2": ["INDUKSI ROTOR", "TANPA SIKAT"],
    "bab-3": ["BILAH MIRING", "DORONG UDARA"],
    "bab-4": ["DORONG AWAL", "KAPASITOR START"],
    "vonis": ["MEDAN PUTAR"],
    "sesudahnya": ["KIPAS ANGIN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
