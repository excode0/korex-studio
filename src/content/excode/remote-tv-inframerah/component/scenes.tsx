import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KODE DENYUTAN", "TIAP TOMBOL"],
    "bab-2": ["38 KHZ", "PEMBAWA"],
    "bab-3": ["GARIS LURUS", "TAK TEMBUS DINDING"],
    "bab-4": ["LOKAL SAJA", "TETANGGA AMAN"],
    "vonis": ["INFRAMERAH"],
    "sesudahnya": ["38 KHZ"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
