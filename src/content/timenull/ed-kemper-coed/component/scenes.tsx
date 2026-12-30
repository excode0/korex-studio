import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1964", "USIA 15"],
    "bab-2": ["1972–73", "8 KORBAN"],
    "bab-3": ["1973", "MENYERAHKAN DIRI"],
    "bab-4": ["1973", "8 VONIS"],
    "vonis": ["8 VONIS", "1973"],
    "sesudahnya": ["MASIH DIPENJARA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
