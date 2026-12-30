import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PENYELIDIK", "PEMBUNUH"],
    "bab-2": ["TERSEBAR", "TERSEMBUNYI"],
    "bab-3": ["2005", "DITANGKAP"],
    "bab-4": ["2008", "36 VONIS"],
    "vonis": ["36 VONIS", "SEUMUR HIDUP"],
    "sesudahnya": ["2008"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
