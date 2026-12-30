import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["8 DES 2026", "GOOGLE"],
    "bab-2": ["LAYER", "EDITABLE"],
    "bab-3": ["PNG", "MASK"],
    "bab-4": ["SVG", "TEKS HIDUP"],
    "vonis": ["8 DES 2026", "LAYER"],
    "sesudahnya": ["LAYER OTOMATIS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
