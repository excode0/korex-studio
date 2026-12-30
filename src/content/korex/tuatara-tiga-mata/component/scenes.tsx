import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MATA KETIGA", "DI PUNCAK KEPALA"],
    "bab-2": ["SENDIRI HIDUP", "SEJAK DINOSAURUS"],
    "bab-3": ["100+ TAHUN", "TELUR SETAHUN"],
    "bab-4": ["SUAKA PULAU", "DILINDUNGI KETAT"],
    "vonis": ["MATA KETIGA"],
    "sesudahnya": ["TUATARA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
