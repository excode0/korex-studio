import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["14 BULAN", "1926–27"],
    "bab-2": ["1927", "WINNIPEG"],
    "bab-3": ["EKSTRADISI", "KANADA"],
    "bab-4": ["1931", "22 KORBAN"],
    "vonis": ["1931", "22 KORBAN"],
    "sesudahnya": ["KOORDINASI AS-KANADA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
