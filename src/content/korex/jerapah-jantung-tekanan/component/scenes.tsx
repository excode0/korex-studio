import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2 METER", "GRAVITASI"],
    "bab-2": ["2X MANUSIA", "TEKANAN"],
    "bab-3": ["KATUP VENA", "STOKING ALAMI"],
    "bab-4": ["MENUNDUK AMAN", "TEREDAM"],
    "vonis": ["TEKANAN"],
    "sesudahnya": ["GRAVITASI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
