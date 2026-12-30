import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["200 DERAJAT", "SIKLUS BIMETAL"],
    "bab-2": ["TETES UAP", "SEKEJAP JADI STEAM"],
    "bab-3": ["LEMBAB PANAS", "LURUS LICIN"],
    "bab-4": ["DIAL SUHU", "SESUAI KAIN"],
    "vonis": ["SETRIKA UAP"],
    "sesudahnya": ["UAP SOL"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
