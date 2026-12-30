import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SCARBOROUGH", "SERANGAN RUNTUN"],
    "bab-2": ["1991–92", "2 REMAJA"],
    "bab-3": ["1993", "DNA KUNCI"],
    "bab-4": ["1995", "BERBAHAYA"],
    "vonis": ["2 KORBAN", "DANGEROUS"],
    "sesudahnya": ["1991–92"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
