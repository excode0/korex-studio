import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SUARA TAUTAN", "BOBOT"],
    "bab-2": ["0,85", "DAMPING"],
    "bab-3": ["1998", "GOOGLE"],
    "bab-4": ["RATUSAN SINYAL", "FONDASI"],
    "vonis": ["0,85", "1998"],
    "sesudahnya": ["2016"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
