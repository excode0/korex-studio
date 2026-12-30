import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1989–91", "FREEWAY"],
    "bab-2": ["1992", "DITANGKAP"],
    "bab-3": ["1995", "12 VONIS"],
    "bab-4": ["MORATORIUM", "DEATH ROW"],
    "vonis": ["12 KORBAN", "DEATH ROW"],
    "sesudahnya": ["1989–91"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
