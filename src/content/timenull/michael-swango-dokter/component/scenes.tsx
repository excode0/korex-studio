import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SEDEKADE", "3 NEGARA BAGIAN"],
    "bab-2": ["1997", "DITANGKAP FBI"],
    "bab-3": ["2000", "3 RESMI"],
    "bab-4": ["2010", "WAFAT PENJARA"],
    "vonis": ["3 RESMI", "60 KLAIM"],
    "sesudahnya": ["1983–2010"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
