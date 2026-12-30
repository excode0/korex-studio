import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["DES 1977", "SEBULAN"],
    "bab-2": ["1978", "DITANGKAP"],
    "bab-3": ["1979", "6 VONIS"],
    "bab-4": ["1980", "SEL PENJARA"],
    "vonis": ["6 KORBAN", "1979"],
    "sesudahnya": ["KOMPETENSI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
