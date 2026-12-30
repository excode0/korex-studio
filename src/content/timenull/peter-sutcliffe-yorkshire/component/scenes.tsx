import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1975", "LEEDS"],
    "bab-2": ["TERLEPAS", "KRITIK POLISI"],
    "bab-3": ["1981", "SHEFFIELD"],
    "bab-4": ["1981", "2020 WAFAT"],
    "vonis": ["13 KORBAN", "20 VONIS"],
    "sesudahnya": ["REFORMASI POLISI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
