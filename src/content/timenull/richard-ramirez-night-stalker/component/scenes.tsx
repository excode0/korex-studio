import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1984", "LOS ANGELES"],
    "bab-2": ["1985", "DITANGKAP"],
    "bab-3": ["13 PEMBUNUHAN", "VONIS MATI"],
    "bab-4": ["2013", "SAN QUENTIN"],
    "vonis": ["13 KORBAN", "1989"],
    "sesudahnya": ["ARSIP FORENSIK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
