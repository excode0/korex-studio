import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2017", "TETANGGA"],
    "bab-2": ["12 JAN 2025", "CIBARUSAH"],
    "bab-3": ["12 TAHUN", "RP269,7 JT"],
    "bab-4": ["RESTITUSI", "PASCA-VONIS"],
    "vonis": ["12 TAHUN", "RESTITUSI"],
    "sesudahnya": ["2025"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
