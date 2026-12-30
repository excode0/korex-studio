import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TANPA KUNCI", "ELEKTRONIS PENUH"],
    "bab-2": ["COCOK SIDIK", "IZIN LISTRIK"],
    "bab-3": ["TARIK MAGNET", "BAUT BEBAS"],
    "bab-4": ["LOG AKSES", "TERCATAT OTOMATIS"],
    "vonis": ["SOLENOID"],
    "sesudahnya": ["KUNCI PINTAR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
