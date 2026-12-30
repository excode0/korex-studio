import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1989–90", "4 KORBAN"],
    "bab-2": ["1990", "BURU BESAR"],
    "bab-3": ["1991", "BERBAHAYA"],
    "bab-4": ["2023", "WAFAT PENJARA"],
    "vonis": ["4 KORBAN", "BERBAHAYA"],
    "sesudahnya": ["1989–90"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
