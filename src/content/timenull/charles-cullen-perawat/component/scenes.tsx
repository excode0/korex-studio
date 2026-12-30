import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1988–2003", "BANYAK RS"],
    "bab-2": ["2003", "DITANGKAP"],
    "bab-3": ["40 DIAKUI", "11 RESMI"],
    "bab-4": ["2004", "BERLAPIS"],
    "vonis": ["11 RESMI", "40 KLAIM"],
    "sesudahnya": ["2003"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
