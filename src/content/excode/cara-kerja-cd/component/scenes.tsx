import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
  "bab-1": [
    "Spiral ±5 km",
    "Pit & land",
    "Satu jalur"
  ],
  "bab-2": [
    "Laser inframerah",
    "Titik < 1 µm",
    "Pantulan = 1 dan 0"
  ],
  "bab-3": [
    "CLV",
    "500 → 200 rpm",
    "Laju data konstan"
  ],
  "bab-4": [
    "Pit = tulisan",
    "Pola panjang-pendek",
    "Cahaya → suara"
  ],
  "vonis": [
    "Cahaya membaca pola",
    "Pit bukan kerusakan"
  ],
  "sesudahnya": [
    "Plastik → cloud",
    "Data tetap pola"
  ]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
