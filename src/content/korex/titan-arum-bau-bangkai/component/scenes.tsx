import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["3 METER", "TERTINGGI DUNIA"],
    "bab-2": ["BAU BUSUK", "KUMBANG TERTIPU"],
    "bab-3": ["2–3 HARI", "LANGKA MEKAR"],
    "bab-4": ["UMBI 100 KG", "TABUNGAN TAHUNAN ENERGI"],
    "vonis": ["3 METER"],
    "sesudahnya": ["BAU BANGKAI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
