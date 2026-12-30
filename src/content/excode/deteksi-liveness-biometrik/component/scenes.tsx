import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["FOTO MENIPU", "VIDEO PALSU"],
    "bab-2": ["TANTANGAN ACAK", "GERAK HIDUP"],
    "bab-3": ["INFRAMERAH", "KEDALAMAN 3D"],
    "bab-4": ["ISO 30107", "UJI TAHANAN"],
    "vonis": ["LIVENESS"],
    "sesudahnya": ["HIDUP = BUKTI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
