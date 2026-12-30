import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1976", "BRONX"],
    "bab-2": ["6 TEWAS", "7 LUKA"],
    "bab-3": ["TIKET PARKIR", "1977"],
    "bab-4": ["1978", "6 SEUMUR HIDUP"],
    "vonis": ["6 SEUMUR HIDUP", "1978"],
    "sesudahnya": ["MASIH DIPENJARA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
