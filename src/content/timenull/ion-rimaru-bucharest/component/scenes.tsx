import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1970–71", "BUCHAREST"],
    "bab-2": ["1971", "KORBAN SELAMAT"],
    "bab-3": ["1971", "VONIS MATI"],
    "bab-4": ["1971", "EKSEKUSI"],
    "vonis": ["4 KORBAN", "EKSEKUSI"],
    "sesudahnya": ["1970–71"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
