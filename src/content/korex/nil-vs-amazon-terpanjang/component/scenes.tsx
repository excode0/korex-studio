import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["±6.650 KM", "NIL"],
    "bab-2": ["2007", "DIPERDEBATKAN"],
    "bab-3": ["±20% AIR SUNGAI DUNIA", "DEBIT NO.1"],
    "bab-4": ["PANJANG", "DEBIT"],
    "vonis": ["NIL", "AMAZON"],
    "sesudahnya": ["DIPERDEBATKAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
