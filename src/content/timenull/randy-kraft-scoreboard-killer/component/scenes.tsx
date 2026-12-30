import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1972–83", "PINGGIR JALAN"],
    "bab-2": ["DAFTAR KODE", "POLA JELAS"],
    "bab-3": ["1983", "MELARIKAN DIRI"],
    "bab-4": ["1989", "16 VONIS"],
    "vonis": ["16 VONIS", "DEATH ROW"],
    "sesudahnya": ["1989"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
