import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PER TOMBOL", "INDIVIDUAL"],
    "bab-2": ["PEGAS TEKAN", "KONTAK TUTUP"],
    "bab-3": ["LINEAR MULUS", "KLIKY BERISIK"],
    "bab-4": ["HOT SWAP", "GANTI SATU"],
    "vonis": ["MEKANIK"],
    "sesudahnya": ["SWITCH"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
