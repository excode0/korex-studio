import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["19.000 SIDIK", "1967"],
    "bab-2": ["TINJAUAN 2023", "DNA PENUH"],
    "bab-3": ["1 MILIAR X", "4 AHLI SIDIK"],
    "bab-4": ["92 TAHUN", "SEUMUR HIDUP"],
    "vonis": ["SEUMUR HIDUP", "MINIMUM 20 TAHUN"],
    "sesudahnya": ["COLD CASE REVIEW"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
