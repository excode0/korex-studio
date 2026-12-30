import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["GUNDUKAN RAKSASA", "MESIN IKLIM"],
    "bab-2": ["SALURAN UDARA", "PARU-PARU SARANG"],
    "bab-3": ["KEBUN DALAM", "PANEN JAMUR"],
    "bab-4": ["KOTA SERANGGA", "AC ALAMI"],
    "vonis": ["TERMITARIUM"],
    "sesudahnya": ["VENTILASI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
