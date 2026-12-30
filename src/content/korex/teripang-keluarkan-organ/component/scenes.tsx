import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["EVISERASI", "LEMPAR ORGAN"],
    "bab-2": ["LENGKET BERACUN", "PENGALIH"],
    "bab-3": ["MINGGUAN REGEN", "ORGAN BARU"],
    "bab-4": ["BERTAHAN HIDUP", "SEMENTARA KOSONG"],
    "vonis": ["EVISERASI"],
    "sesudahnya": ["REGENERASI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
