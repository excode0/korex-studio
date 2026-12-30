import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["7 KORBAN", "FLORIDA"],
    "bab-2": ["1991", "PORT ORANGE"],
    "bab-3": ["6 VONIS", "PENGAKUAN"],
    "bab-4": ["2002", "FLORIDA"],
    "vonis": ["7 KORBAN", "2002"],
    "sesudahnya": ["MONSTER 2003"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
