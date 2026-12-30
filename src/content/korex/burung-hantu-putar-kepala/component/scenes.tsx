import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MATA TUBULAR", "TIDAK BERGERAK"],
    "bab-2": ["270°", "¾ LINGKARAN"],
    "bab-3": ["14 vs 7", "SENDI PIVOT"],
    "bab-4": ["CADANGAN DARAH", "2013"],
    "vonis": ["270°", "14 TULANG"],
    "sesudahnya": ["SENDI PUTAR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
