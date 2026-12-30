import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TERBUKA DIBACA", "SEMUA BOLEH"],
    "bab-2": ["UBAH DAN BAGI", "BUKAN SEKADAR GRATIS"],
    "bab-3": ["MIT PERMISIF", "GPL COPYLEFT"],
    "bab-4": ["LINUX DI MANA-MANA", "INFRASTRUKTUR"],
    "vonis": ["OPEN SOURCE"],
    "sesudahnya": ["KODE TERBUKA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
