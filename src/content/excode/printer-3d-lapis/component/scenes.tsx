import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["IRISAN", "LAPIS"],
    "bab-2": ["1984", "3D SYSTEMS"],
    "bab-3": ["FDM", "FILAMEN"],
    "bab-4": ["PENYANGGA", "LEBIH LEMAH"],
    "vonis": ["1984", "FDM"],
    "sesudahnya": ["MEDIS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
