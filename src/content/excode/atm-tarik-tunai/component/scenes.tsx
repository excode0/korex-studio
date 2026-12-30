import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PIN BENAR", "SALDO DIPERIKSA"],
    "bab-2": ["PILIH PECAHAN", "HITUNG TEPAT"],
    "bab-3": ["AMBIL SEGERA", "DITARIK KEMBALI"],
    "bab-4": ["SALDO BERKURANG", "BUKTI CATATAN"],
    "vonis": ["ATM"],
    "sesudahnya": ["TUNAI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
