import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1990", "GAINESVILLE"],
    "bab-2": ["1990", "DNA MENGHUBUNGKAN"],
    "bab-3": ["1994", "5 VONIS MATI"],
    "bab-4": ["2006", "KURSI LISTRIK"],
    "vonis": ["5 KORBAN", "EKSEKUSI"],
    "sesudahnya": ["1990"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
