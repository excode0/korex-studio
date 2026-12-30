import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TITIK DIDIH", "PENANDA ALAMI"],
    "bab-2": ["MAGNET TAHAN", "SAKLAR NYALA"],
    "bab-3": ["LONJAK PANAS", "LEPAS MAGNET"],
    "bab-4": ["MODE HANGAT", "OTOMATIS FISIKA"],
    "vonis": ["BIMETAL"],
    "sesudahnya": ["100 DERAJAT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
