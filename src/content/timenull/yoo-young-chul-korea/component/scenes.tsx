import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2003–04", "SEOUL"],
    "bab-2": ["2004", "MENGAKU 20"],
    "bab-3": ["2005", "VONIS MATI"],
    "bab-4": ["MORATORIUM", "DEBAT MATI"],
    "vonis": ["20 KORBAN", "EKSEKUSI"],
    "sesudahnya": ["2003–05"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
