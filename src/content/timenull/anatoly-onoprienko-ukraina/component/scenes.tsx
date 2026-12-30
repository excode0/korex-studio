import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1989–96", "UKRAINA"],
    "bab-2": ["1996", "DITANGKAP"],
    "bab-3": ["1999", "52 VONIS"],
    "bab-4": ["2013", "54 TAHUN"],
    "vonis": ["52 KORBAN", "SEUMUR HIDUP"],
    "sesudahnya": ["1989–96"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
