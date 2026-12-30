import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KERTAS TERBATAS", "BUTUH BUKTI"],
    "bab-2": ["PASIF", "DEKAT NFC SAJA"],
    "bab-3": ["TANDA TANGAN", "TERDETEKSI UBAH"],
    "bab-4": ["GERBANG OTOMATIS", "HITUNGAN DETIK"],
    "vonis": ["E-PASSPORT"],
    "sesudahnya": ["PKD ICAO"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
