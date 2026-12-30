import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TEGAK VERTIKAL", "KEPALA KE ATAS"],
    "bab-2": ["2008", "TAG REKAM"],
    "bab-3": ["DIAM TOTAL", "NAPAS LAMBAT"],
    "bab-4": ["GLOBAL", "BUKAN KEBETULAN"],
    "vonis": ["TIDUR TEGAK"],
    "sesudahnya": ["VERTIKAL"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
