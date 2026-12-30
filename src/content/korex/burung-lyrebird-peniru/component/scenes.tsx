import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PANGGUNG HUTAN", "PERTUNJUKAN"],
    "bab-2": ["PULUHAN SPESIES", "PLUS MESIN"],
    "bab-3": ["BELAJAR SEUMUR HIDUP", "SIRINGS"],
    "bab-4": ["SELEKSI SEKSUAL", "IKLAN GENETIKA"],
    "vonis": ["SUPERB LYREBIRD"],
    "sesudahnya": ["PENIRU ULUNG"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
