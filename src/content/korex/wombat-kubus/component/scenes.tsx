import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["±2 CM", "PULUHAN KUBUS"],
    "bab-2": ["ELASTISITAS", "CETAKAN BIOLOGIS"],
    "bab-3": ["PENANDA WILAYAH", "ANTI GELINDING"],
    "bab-4": ["PENGGALI", "MARSUPIAL"],
    "vonis": ["±2 CM", "SATU-SATUNYA"],
    "sesudahnya": ["REKAYASA BIOLOGIS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
