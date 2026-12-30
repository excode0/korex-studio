import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2014–15", "4 PRIA"],
    "bab-2": ["2016", "4 VONIS"],
    "bab-3": ["2016", "WHOLE LIFE"],
    "bab-4": ["2021", "KRITIK POLISI"],
    "vonis": ["4 KORBAN", "WHOLE LIFE"],
    "sesudahnya": ["2014–21"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
