import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KABIN TRUK", "MODIFIKASI SOPIR"],
    "bab-2": ["1990", "DITEMUKAN SEKARAT"],
    "bab-3": ["3 DIAKUI", "PERJALANAN TRUK"],
    "bab-4": ["1992", "SEUMUR ARIZONA"],
    "vonis": ["1 VONIS", "3 KLAIM"],
    "sesudahnya": ["1990"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
