import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
  "bab-1": [
    "Tambang ilegal Bangka",
    "Sewa smelter",
    "Dana CSR"
  ],
  "bab-2": [
    "±Rp 271 T ekologis",
    "±Rp 300 T total",
    "Taksiran, bukan vonis"
  ],
  "bab-3": [
    "Tuntutan 12 tahun",
    "Vonis 6,5 tahun",
    "Rp 210 miliar"
  ],
  "bab-4": [
    "6,5 → 20 tahun",
    "Rp 210 M → 420 M",
    "Selisih 52 hari"
  ],
  "bab-5": [
    "Kasasi ditolak",
    "25 Juni 2025",
    "Inkrah"
  ],
  "vonis": [
    "20 tahun",
    "Rp 420 miliar",
    "Subsider 10 tahun"
  ],
  "sesudahnya": [
    "Bekas tambang Bangka",
    "±Rp 271 T kerusakan",
    "Pemulihan belum selesai"
  ]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
