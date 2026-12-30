import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BACKLIGHT", "GORDEN CAIR"],
    "bab-2": ["EMISSIVE", "HITAM TOTAL"],
    "bab-3": ["BURN-IN", "LEBIH MAHAL"],
    "bab-4": ["MINI-LED", "LOCAL DIMMING"],
    "vonis": ["EMISSIVE", "BACKLIGHT"],
    "sesudahnya": ["MICROLED"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
