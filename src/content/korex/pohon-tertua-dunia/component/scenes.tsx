import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
  "bab-1": [
    "±2831 SM",
    "Lebih 4.800 tahun",
    "White Mountains"
  ],
  "bab-2": [
    "Satu cincin = 1 tahun",
    "Inti kayu seukuran sedotan",
    "Tanpa ditebang"
  ],
  "bab-3": [
    "Tanah miskin",
    "Angin kencang",
    "Kayu padat & awet"
  ],
  "bab-4": [
    "Lokasi rahasia",
    "Prometheus 1964",
    "Cegah vandalisme"
  ],
  "vonis": [
    "Non-klonal tertua",
    "Bukan yang terbesar"
  ],
  "sesudahnya": [
    "Arsip iklim",
    "Cincin tahunan"
  ]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
