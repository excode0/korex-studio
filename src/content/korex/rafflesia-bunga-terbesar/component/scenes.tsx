import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1 METER", "TANPA BATANG"],
    "bab-2": ["BAU BUSUK", "LALAT TERTIPU"],
    "bab-3": ["BERHARI-HARI", "LANGKA MEKAR"],
    "bab-4": ["PARASIT PENUH", "DARI INANG"],
    "vonis": ["TERBESAR"],
    "sesudahnya": ["RAFFLESIA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
