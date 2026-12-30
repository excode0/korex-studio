import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PELAPUKAN", "ION TERLARUT"],
    "bab-2": ["PENGUAPAN", "TERTINGGAL"],
    "bab-3": ["±35 PERMIL", "GEOLOGI"],
    "bab-4": ["DANAU GARAM", "TERTUTUP"],
    "vonis": ["±35 PERMIL", "SUNGAI"],
    "sesudahnya": ["KIRIMAN BERLANJUT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
