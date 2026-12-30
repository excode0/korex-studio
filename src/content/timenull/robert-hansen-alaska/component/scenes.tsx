import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["ANCHORAGE", "1971–83"],
    "bab-2": ["1983", "MELARIKAN DIRI"],
    "bab-3": ["17 DIAKUI", "461 TAHUN"],
    "bab-4": ["2014", "75 TAHUN"],
    "vonis": ["461 TAHUN", "17 DIAKUI"],
    "sesudahnya": ["1983"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
