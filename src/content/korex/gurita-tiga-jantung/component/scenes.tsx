import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["3 JANTUNG", "2 INSANG + 1 TUBUH"],
    "bab-2": ["HEMOSIANIN", "TEMBAGA = BIRU"],
    "bab-3": ["±500 JT NEURON", "⅔ DI LENGAN"],
    "bab-4": ["REGENERASI", "BERBULAN-BULAN"],
    "vonis": ["3 JANTUNG", "DARAH BIRU"],
    "sesudahnya": ["MODEL KECERDASAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
