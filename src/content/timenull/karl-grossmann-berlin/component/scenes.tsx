import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1921", "BERLIN"],
    "bab-2": ["1921", "DITEMUKAN"],
    "bab-3": ["1922", "VONIS MATI"],
    "bab-4": ["1922", "BUNUH DIRI"],
    "vonis": ["3 KORBAN", "BUNUH DIRI"],
    "sesudahnya": ["1921"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
