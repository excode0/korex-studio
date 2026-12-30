import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KALIUM-40", "MUATAN BESAR"],
    "bab-2": ["ALAMI", "DI TUBUHMU JUGA"],
    "bab-3": ["±0,1 µSv", "JAUH DI BAWAH LATAR"],
    "bab-4": ["BED", "KOMUNIKASI RISIKO"],
    "vonis": ["±0,1 µSv", "ALAMI"],
    "sesudahnya": ["BED"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
