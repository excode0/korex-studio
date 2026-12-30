import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Rantai HASH", "TAK BISA ROBEK"],
    "bab-2": ["NODE", "KONSENSUS"],
    "bab-3": ["2008", "NAKAMOTO"],
    "bab-4": ["CATATAN", "PASOK"],
    "vonis": ["2008", "KONSENSUS"],
    "sesudahnya": ["MISTERI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
