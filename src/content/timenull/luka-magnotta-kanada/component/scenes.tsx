import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2012", "MONTREAL"],
    "bab-2": ["POS KANADA", "GEMPAR NASIONAL"],
    "bab-3": ["2012", "BERLIN"],
    "bab-4": ["2014", "SEUMUR HIDUP"],
    "vonis": ["1 KORBAN", "SEUMUR HIDUP"],
    "sesudahnya": ["2012"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
