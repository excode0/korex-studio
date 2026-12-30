import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["3 LAPIS", "KUPAS BERGILIR"],
    "bab-2": ["PARSIAL", "TERDISTRIBUKSI"],
    "bab-3": ["2004", "PUBLIK"],
    "bab-4": ["LATENSI", "KERAHASIAAN"],
    "vonis": ["3 RELAY", "2004"],
    "sesudahnya": ["TOR BROWSER"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
