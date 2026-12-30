import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2,4 GHz", "5 GHz"],
    "bab-2": ["BERGILIRAN", "ANTI TABRAKAN"],
    "bab-3": ["1997", "2 Mbps AWAL"],
    "bab-4": ["6 GHz", "WIFI 6E"],
    "vonis": ["802.11", "1997"],
    "sesudahnya": ["802.11be"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
