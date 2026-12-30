import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SUBMERSIBEL MINI", "DI DALAM GALON"],
    "bab-2": ["TEKAN HIDUP", "AIR NAIK DERAS"],
    "bab-3": ["LEPAS MATI", "TOMBOL LANGSUNG"],
    "bab-4": ["MANDIRI TOTAL", "ISI USB"],
    "vonis": ["POMPA GALON"],
    "sesudahnya": ["ELEKTRIK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
