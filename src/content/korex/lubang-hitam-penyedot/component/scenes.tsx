import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BUKAN PENYEDOT", "HUKUM SAMA"],
    "bab-2": ["MASSA SAMA", "ORBIT SAMA"],
    "bab-3": ["HORIZON", "LEBIH DEKAT = BERBAHAYA"],
    "bab-4": ["ORBIT STABIL", "BUKAN MULUT"],
    "vonis": ["MASSA", "JARAK"],
    "sesudahnya": ["FOTO 2019"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
