import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2000–03", "4 PROVINSI"],
    "bab-2": ["2003", "DITANGKAP"],
    "bab-3": ["65 DIAKUI", "4 PROVINSI"],
    "bab-4": ["2004", "EKSEKUSI"],
    "vonis": ["65 DIAKUI", "EKSEKUSI"],
    "sesudahnya": ["2000–04"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
