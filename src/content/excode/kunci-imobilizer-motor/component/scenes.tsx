import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["LOGAM SAJA", "TAK CUKUP"],
    "bab-2": ["INDUKSI CHIP", "TANPA BATERAI"],
    "bab-3": ["COCOK KODE", "IZIN HIDUP"],
    "bab-4": ["LOGAM GAGAL", "CHIP WAJIB COCOK"],
    "vonis": ["IMOBILIZER"],
    "sesudahnya": ["TRANSPONDER"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
