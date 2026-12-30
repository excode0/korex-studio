import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["LED HIJAU", "SERAP KULIT"],
    "bab-2": ["VOLUME BERUBAH", "PANTUL BERUBAH"],
    "bab-3": ["NOISE GERAKAN", "DISARING AKSELEROMETER"],
    "bab-4": ["TERUS-MENERUS", "SEPANJANG HARI"],
    "vonis": ["PPG"],
    "sesudahnya": ["DENYUT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
