import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["RUGI KONVERSI", "PANAS"],
    "bab-2": ["FAST CHARGING", "ARUS BESAR"],
    "bab-3": ["PROSESOR", "LATAR BELAKANG"],
    "bab-4": ["SINAR MATAHARI", "CASING"],
    "vonis": ["RUGI KONVERSI", "LANJUT"],
    "sesudahnya": ["VAPOR CHAMBER"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
