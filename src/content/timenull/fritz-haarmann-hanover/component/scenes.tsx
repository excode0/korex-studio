import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["STASIUN", "JANJI PALSU"],
    "bab-2": ["1924", "PENGGELADAHAN"],
    "bab-3": ["24 VONIS", "1925"],
    "bab-4": ["1925", "HANNOVER"],
    "vonis": ["24 VONIS", "1925"],
    "sesudahnya": ["1925"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
