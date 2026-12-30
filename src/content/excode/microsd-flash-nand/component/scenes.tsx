import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["GERBANG APUNG", "ELEKTRON TERPERANGKAP"],
    "bab-2": ["TANPA DAYA", "DATA TETAP UTUH"],
    "bab-3": ["MILIARAN SEL", "SEUKURAN KUKU"],
    "bab-4": ["SIKLUS TERBATAS", "AUS MENULIS"],
    "vonis": ["NAND"],
    "sesudahnya": ["FLOATING GATE"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
