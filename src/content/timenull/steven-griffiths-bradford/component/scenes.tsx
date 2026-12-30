import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2009–10", "BRADFORD"],
    "bab-2": ["JULUKAN SENDIRI", "DI SIDANG"],
    "bab-3": ["2010", "DITANGKAP"],
    "bab-4": ["2011", "TARIF PENUH"],
    "vonis": ["3 KORBAN", "TARIF PENUH"],
    "sesudahnya": ["2009–11"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
