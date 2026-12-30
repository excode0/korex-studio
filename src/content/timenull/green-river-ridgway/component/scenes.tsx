import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Green River", "1982"],
    "bab-2": ["1998", "Boeing"],
    "bab-3": ["DNA", "30 Nov 2001"],
    "bab-4": ["71", "49 seumur hidup"],
    "bab-5": ["seumur hidup", "sungai"],
    "vonis": ["49 seumur hidup berturut-turut."],
    "sesudahnya": ["Sungai yang mengingat."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
