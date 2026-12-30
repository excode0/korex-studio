import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["FETCH", "DECODE", "EXECUTE"],
    "bab-2": ["GHz", "MILYARAN CYCLE"],
    "bab-3": ["L1", "L2", "L3"],
    "bab-4": ["1971", "4004"],
    "vonis": ["GHz", "MULTI-CORE"],
    "sesudahnya": ["MULTI-CORE"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
