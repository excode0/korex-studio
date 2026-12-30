import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1970–73", "28 KORBAN"],
    "bab-2": ["2 AJUDAN", "REKRUTAN"],
    "bab-3": ["1973", "DITEMBAK"],
    "bab-4": ["TANPA VONIS", "1973"],
    "vonis": ["28 KORBAN", "TANPA ADIL"],
    "sesudahnya": ["1973"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
