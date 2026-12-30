import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PING MS", "PULANG-PERGI"],
    "bab-2": ["<30 MS", ">100 MS RUSAK"],
    "bab-3": ["JITTER", "STABIL > RENDAH"],
    "bab-4": ["WI-FI", "ETHERNET"],
    "vonis": ["MS", "PING"],
    "sesudahnya": ["EDGE SERVER"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
