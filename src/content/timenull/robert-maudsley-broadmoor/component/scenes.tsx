import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1974", "BROADMOOR"],
    "bab-2": ["1978", "3 TAHANAN"],
    "bab-3": ["1978", "BERLAPIS"],
    "bab-4": ["HINGGA KINI", "TAK BEBAS"],
    "vonis": ["3 TAHANAN", "SEUMUR BERLAPIS"],
    "sesudahnya": ["1978"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
