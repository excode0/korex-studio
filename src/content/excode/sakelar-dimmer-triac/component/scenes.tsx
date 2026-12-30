import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["POTONG FASA", "AWAL GELOMBANG"],
    "bab-2": ["TUNDA LAMA", "MAKIN REDUP"],
    "bab-3": ["TANPA PANAS", "EFISIEN PENUH"],
    "bab-4": ["COCOK BEBAN", "LED KHUSUS DIMMER"],
    "vonis": ["TRIAC"],
    "sesudahnya": ["POTONG FASA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
