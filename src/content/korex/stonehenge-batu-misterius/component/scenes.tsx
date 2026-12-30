import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["±240 KM", "DARI WALES"],
    "bab-2": ["±1000 THN", "BERTAHAP"],
    "bab-3": ["KUBURAN", "ASTRONOMI", "SEMBUH"],
    "bab-4": ["DEBAT TERBUKA", "DATA BARU"],
    "vonis": ["±240 KM", "±3000 SM"],
    "sesudahnya": ["UNESCO"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
