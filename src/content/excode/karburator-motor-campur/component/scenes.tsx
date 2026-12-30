import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["VENTURI SEMPIT", "TEKANAN TURUN"],
    "bab-2": ["JET KECIL", "KABUT CAMPURAN"],
    "bab-3": ["ANGKAT JARUM", "GAS BERTAMBAH"],
    "bab-4": ["LEVEL STABIL", "PELAMPUNG JAGA"],
    "vonis": ["VENTURI"],
    "sesudahnya": ["KARBURATOR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
