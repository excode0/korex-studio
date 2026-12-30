import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1978", "PIEST"],
    "bab-2": ["26 DI RUMAH", "33 TOTAL"],
    "bab-3": ["BADUT PESTA", "CITRA SOSIAL"],
    "bab-4": ["1994", "STATEVILLE"],
    "vonis": ["33 KORBAN", "1994"],
    "sesudahnya": ["MEMORIAL"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
