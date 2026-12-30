import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1983–85", "CALAVERAS"],
    "bab-2": ["1985", "12 KORBAN"],
    "bab-3": ["EKSTRADISI", "1998"],
    "bab-4": ["1999", "SEUMUR HIDUP"],
    "vonis": ["12 KORBAN", "1999"],
    "sesudahnya": ["EKSTRADISI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
