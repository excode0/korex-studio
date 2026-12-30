import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MASUK KISI", "MOTOR KIPAS"],
    "bab-2": ["NICHROME PANAS", "ALIRAN HANGAT"],
    "bab-3": ["UAPKAN AIR", "RAMBUT KERING"],
    "bab-4": ["ATUR SUHU", "SESUAI RAMBUT"],
    "vonis": ["HAIR DRYER"],
    "sesudahnya": ["EMBUSAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
