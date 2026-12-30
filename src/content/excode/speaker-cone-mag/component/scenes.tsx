import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["ARUS AUDIO", "BOLAK CEPAT"],
    "bab-2": ["MEDAN PERMANEN", "DORONG COIL"],
    "bab-3": ["DORONG UDARA", "GELOMBANG BUNYI"],
    "bab-4": ["FREKUENSI NADA", "BAGI DRIVER"],
    "vonis": ["VOICE COIL"],
    "sesudahnya": ["KERUCUT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
