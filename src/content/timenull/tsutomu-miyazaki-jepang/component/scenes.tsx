import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["4 ANAK", "1988–89"],
    "bab-2": ["1989", "DITANGKAP"],
    "bab-3": ["1997", "VONIS MATI"],
    "bab-4": ["2008", "EKSEKUSI"],
    "vonis": ["4 VONIS", "EKSEKUSI"],
    "sesudahnya": ["1988–2008"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
