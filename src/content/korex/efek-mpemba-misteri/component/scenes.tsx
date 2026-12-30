import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TANZANIA", "1960-AN"],
    "bab-2": ["1969", "PHYSICS EDUCATION"],
    "bab-3": ["EVAPORASI", "KONVEKSI"],
    "bab-4": ["KONDISIONAL", "BELUM FINAL"],
    "vonis": ["1969", "DIPERDEBATKAN"],
    "sesudahnya": ["DIPERDEBATKAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
