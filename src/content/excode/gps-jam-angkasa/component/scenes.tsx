import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
  "bab-1": [
    "Jam atom",
    "Waktu + posisi",
    "Jarak dari selisih waktu"
  ],
  "bab-2": [
    "3 satelit = 1 titik",
    "Satelit ke-4 koreksi jam",
    "Trilaterasi"
  ],
  "bab-3": [
    "38 µs per hari",
    "Tanpa koreksi: 10 km/hari",
    "Efek relativitas"
  ],
  "bab-4": [
    "Satelit hanya memancar",
    "Ponsel yang menghitung"
  ],
  "vonis": [
    "Waktu = posisi",
    "Relativitas + jam atom"
  ],
  "sesudahnya": [
    "38 µs/hari",
    "Einstein di saku"
  ]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
