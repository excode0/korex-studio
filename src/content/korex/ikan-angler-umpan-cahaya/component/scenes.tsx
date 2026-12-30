import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["GELAP ABADI", "CAHAYA SENDIRI"],
    "bab-2": ["BAKTERI SIMBION", "ESCA MENYALA"],
    "bab-3": ["DEKATI CAHAYA", "DITELAN CEPAT"],
    "bab-4": ["DIMORFISME", "EKSTREM"],
    "vonis": ["ESCA"],
    "sesudahnya": ["BIOLUMINESENSI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
