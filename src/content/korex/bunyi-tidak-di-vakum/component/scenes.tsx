import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["GETARAN", "BUTUH MEDIUM"],
    "bab-2": ["BEL VAKUM", "MAKIN SUNYI"],
    "bab-3": ["FIKSI FILM", "EFEK SUARA"],
    "bab-4": ["PADATAN", "KONTAK LANGSUNG"],
    "vonis": ["MEDIUM", "VAKUM = SUNYI"],
    "sesudahnya": ["RADIO"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
