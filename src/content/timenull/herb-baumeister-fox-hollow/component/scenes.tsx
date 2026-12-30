import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BAR GAY", "1993–96"],
    "bab-2": ["1996", "DITEMUKAN"],
    "bab-3": ["1996", "KE KANADA"],
    "bab-4": ["1996", "BUNUH DIRI"],
    "vonis": ["9 KORBAN", "TANPA VONIS"],
    "sesudahnya": ["1996"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
