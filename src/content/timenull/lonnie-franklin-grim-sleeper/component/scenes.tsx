import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1985–2007", "10 KORBAN"],
    "bab-2": ["JEDA PANJANG", "MISTERI"],
    "bab-3": ["2010", "DNA KELUARGA"],
    "bab-4": ["2020", "DEATH ROW"],
    "vonis": ["10 VONIS", "2016"],
    "sesudahnya": ["1985–2010"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
