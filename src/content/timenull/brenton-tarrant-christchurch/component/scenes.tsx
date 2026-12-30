import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2019", "CHRISTCHURCH"],
    "bab-2": ["2019", "DITANGKAP"],
    "bab-3": ["2020", "AKU BERSALAH"],
    "bab-4": ["TANPA BEBAS", "SELANDIA"],
    "vonis": ["51 KORBAN", "TANPA BEBAS"],
    "sesudahnya": ["2019"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
