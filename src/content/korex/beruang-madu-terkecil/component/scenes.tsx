import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["30-65 KG", "TERKECIL DUNIA"],
    "bab-2": ["LADAM ORANYE", "UNIK INDIVIDU"],
    "bab-3": ["LIDAH PANJANG", "CAKAR PEMBONGKAR"],
    "bab-4": ["TIDUR KANOPI", "SIANG HARI"],
    "vonis": ["TERKECIL"],
    "sesudahnya": ["LADAM"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
