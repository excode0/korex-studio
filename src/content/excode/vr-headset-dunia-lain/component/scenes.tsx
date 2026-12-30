import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["STEREO", "KEDALAMAN PALSU"],
    "bab-2": ["6DoF", "PELACAKAN"],
    "bab-3": ["<20 MS", "ANTI MABUK"],
    "bab-4": ["2016", "KONSUMEN"],
    "vonis": ["6DoF", "<20MS"],
    "sesudahnya": ["SIMULASI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
