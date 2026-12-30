import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["FOTON", "ELEKTRON BEBAS"],
    "bab-2": ["1954", "±6%"],
    "bab-3": ["SUHU", "RADIASI"],
    "bab-4": ["MASSAL", "ATAP RUMAH"],
    "vonis": ["1954", "P-N"],
    "sesudahnya": ["TANDEM"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
