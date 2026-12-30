import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1992–2006", "MOSKOW"],
    "bab-2": ["2006", "DITANGKAP"],
    "bab-3": ["2007", "48 VONIS"],
    "bab-4": ["ARKTIK", "SEUMUR HIDUP"],
    "vonis": ["48 VONIS", "KLAIM 64"],
    "sesudahnya": ["2007"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
