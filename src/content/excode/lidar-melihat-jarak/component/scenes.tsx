import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PULSA LASER", "½c × t"],
    "bab-2": ["POINT CLOUD", "3D"],
    "bab-3": ["UDARA", "ARSITEKTUR HILANG"],
    "bab-4": ["OTONOM", "GELAP TOTAL"],
    "vonis": ["TOF", "POINT CLOUD"],
    "sesudahnya": ["PONSEL"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
