import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["9,2 JT KM²", "11 NEGARA"],
    "bab-2": ["GURUN KUTUB", "GURUN PANAS NO.1"],
    "bab-3": ["180+ M", "ANGIN"],
    "bab-4": ["DULU HIJAU", "PRESISI ORBIT"],
    "vonis": ["9,2 JT KM²", "GURUN PANAS NO.1"],
    "sesudahnya": ["DEBU GLOBAL"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
