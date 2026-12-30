import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
  "bab-1": [
    "1994 · Denso Wave",
    "Masahiro Hara",
    "Pelacak komponen"
  ],
  "bab-2": [
    "Finder pattern",
    "3 kotak sudut",
    "Posisi + orientasi"
  ],
  "bab-3": [
    "Koreksi kesalahan",
    "±30% rusak",
    "Logo tetap aman"
  ],
  "bab-4": [
    "Murah & cepat",
    "Tahan kotor",
    "Tiga dekade"
  ],
  "vonis": [
    "Finder + koreksi",
    "Dua kunci QR"
  ],
  "sesudahnya": [
    "Kertas → ponsel",
    "Bayar, menu, tiket"
  ]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
