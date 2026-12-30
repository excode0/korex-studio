import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2009", "WOODSTOCK"],
    "bab-2": ["BUKTI KENDARAAN", "MENGARAH RAFFERTY"],
    "bab-3": ["2012", "TINGKAT PERTAMA"],
    "bab-4": ["SEUMUR CA", "25 THN KELAYAKAN"],
    "vonis": ["1 KORBAN", "SEUMUR"],
    "sesudahnya": ["2009"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
