import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1978–83", "15 KORBAN"],
    "bab-2": ["1983", "CRANLEY GARDENS"],
    "bab-3": ["15 DIAKUI", "6 VONIS"],
    "bab-4": ["2018", "35 TAHUN"],
    "vonis": ["15 KORBAN", "6 VONIS"],
    "sesudahnya": ["REFORMASI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
