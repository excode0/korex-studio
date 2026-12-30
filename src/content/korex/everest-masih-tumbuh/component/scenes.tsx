import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Cm/TAHUN", "LEMPENG INDIA"],
    "bab-2": ["MM/TAHUN", "GPS"],
    "bab-3": ["EROSI", "SELISIH"],
    "bab-4": ["8.848,86 M", "2020"],
    "vonis": ["8.848,86 M", "MASIH NAIK"],
    "sesudahnya": ["TERUS DIAWASI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
