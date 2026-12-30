import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["DUTY CYCLE", "RIBUAN HZ"],
    "bab-2": ["RENDAH = KEDIP", "SENSITIF"],
    "bab-3": ["RATUSAN—RIBUAN HZ", "GERAK LAMBAT"],
    "bab-4": ["DC DIMMING", "NYAMAN"],
    "vonis": ["PWM", "HZ"],
    "sesudahnya": ["BEBAS KEDIP"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
