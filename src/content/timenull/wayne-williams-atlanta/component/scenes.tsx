import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1979–81", "28 KEMATIAN DUGAAN"],
    "bab-2": ["BUKTI SERAT", "PAYNE CATER"],
    "bab-3": ["1982", "2 SEUMUR"],
    "bab-4": ["TETAP DIPENJARA", "2 SEUMUR"],
    "vonis": ["2 VONIS", "28 ATRIBUSI"],
    "sesudahnya": ["1979–81"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
