import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KODE MESIN", "BINER"],
    "bab-2": ["PARSING", "IR"],
    "bab-3": ["1957", "FORTRAN"],
    "bab-4": ["KOMPILE", "INTERPRETASI"],
    "vonis": ["1957", "IR"],
    "sesudahnya": ["JIT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
