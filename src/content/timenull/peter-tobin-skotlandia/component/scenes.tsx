import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1991–2006", "TIGA KOTA"],
    "bab-2": ["2006", "GLASGOW"],
    "bab-3": ["DNA KUNCI", "3 VONIS"],
    "bab-4": ["2022", "PENJARA"],
    "vonis": ["3 VONIS", "1991–2006"],
    "sesudahnya": ["DNA FORENSIK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
