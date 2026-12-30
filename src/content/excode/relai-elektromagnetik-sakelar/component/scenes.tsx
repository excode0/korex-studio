import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["ARUS KECIL", "DARI KONTROL"],
    "bab-2": ["JADI MAGNET", "TARIK ARMATURE"],
    "bab-3": ["KONTAK TUTUP", "ISOLASI TOTAL"],
    "bab-4": ["PUTUS OTOMATIS", "PEGAS KEMBALI"],
    "vonis": ["RELai"],
    "sesudahnya": ["MAGNETIK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
