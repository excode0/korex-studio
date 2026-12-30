import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1966", "CHICAGO"],
    "bab-2": ["1 SELAMAT", "SAKSI KUNCI"],
    "bab-3": ["1967", "8 SEUMUR HIDUP"],
    "bab-4": ["1991", "49 TAHUN"],
    "vonis": ["8 KORBAN", "1967"],
    "sesudahnya": ["1966"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
