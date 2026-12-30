import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MATA TETAP", "MUSTI PUTAR"],
    "bab-2": ["1 POROS", "270 DERAJAT"],
    "bab-3": ["RESERVOIR DARAH", "OTAK AMAN"],
    "bab-4": ["KANTONG UDARA", "AMAN BERKALI"],
    "vonis": ["270 DERAJAT"],
    "sesudahnya": ["PUTAR KEPALA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
