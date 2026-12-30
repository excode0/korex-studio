import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
  "bab-1": [
    "37.095 hektare",
    "Lima perusahaan",
    "Tanpa pelepasan hutan"
  ],
  "bab-2": [
    "Buron → menyerah",
    "15 Agustus 2022",
    "±Rp 78 T dakwaan"
  ],
  "bab-3": [
    "Tuntutan seumur hidup",
    "Vonis 15 tahun",
    "±Rp 42 T"
  ],
  "bab-4": [
    "Penjara 15 → 16",
    "Rp 39,7 T dihapus",
    "Sisa Rp 2,23 T"
  ],
  "bab-5": [
    "PK ditolak",
    "19 September 2024",
    "Inkrah"
  ],
  "vonis": [
    "78 T → 42 T → 2,23 T",
    "Penjara 15 → 16 tahun"
  ],
  "sesudahnya": [
    "Hutan jadi sawit",
    "Berapa harga yang adil?"
  ]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
