import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BUKAN AIR", "LEMAK MURNI"],
    "bab-2": ["PECAH LEMAK", "ENERGI DAN AIR"],
    "bab-3": ["DEHIDRASI EKSTREM", "TETAP HIDUP"],
    "bab-4": ["AYUNAN SUHU", "HEMAT AIR"],
    "vonis": ["LEMAK PUNUK"],
    "sesudahnya": ["TOLERANSI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
