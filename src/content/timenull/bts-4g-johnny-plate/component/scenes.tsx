import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
  "bab-1": [
    "Lima paket 3T",
    "±4.200 titik",
    "±Rp 8,03 T hilang"
  ],
  "bab-2": [
    "17 Mei 2023",
    "Menteri aktif ditahan",
    "Anang & Yohanis"
  ],
  "bab-3": [
    "Vonis 15 tahun",
    "Rp 15,5 miliar",
    "Denda Rp 1 miliar"
  ],
  "bab-4": [
    "Penjara tetap 15",
    "Rp 16,1 M + USD 10.000",
    "Subsider 5 tahun"
  ],
  "bab-5": [
    "Kasasi Johnny ditolak",
    "Land Rover dirampas",
    "Anang 18 → 10 tahun"
  ],
  "vonis": [
    "15 tahun tetap",
    "Rp 16,1 miliar",
    "PK ditolak Mei 2025"
  ],
  "sesudahnya": [
    "±Rp 8,03 T hilang",
    "Desa 3T tanpa sinyal"
  ]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
