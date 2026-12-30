import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MENULAR REFLEKS", "TAK DISADARI"],
    "bab-2": ["±60%", "ORANG DEWASA"],
    "bab-3": ["EMPATI VS DINGIN", "DIPERDEBATKAN"],
    "bab-4": ["MASIH TERBUKA", "UNIVERSAL"],
    "vonis": ["±60%"],
    "sesudahnya": ["MENULAR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
