import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["IKLAN ISTRI", "1931"],
    "bab-2": ["3 ANAK", "BERSAMA LEMKE"],
    "bab-3": ["1931", "DITEMUKAN"],
    "bab-4": ["1932", "DIGANTUNG"],
    "vonis": ["4 KORBAN", "GANTUNG"],
    "sesudahnya": ["1931"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
