import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KONSENTRIS", "SUMBU BERSAMA"],
    "bab-2": ["JALIN LOGAM", "DUA FUNGSI"],
    "bab-3": ["75 OHM", "TANPA PANTULAN"],
    "bab-4": ["KONEKTOR F", "ULIR KENCANG"],
    "vonis": ["KOAKSIAL"],
    "sesudahnya": ["75 OHM"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
