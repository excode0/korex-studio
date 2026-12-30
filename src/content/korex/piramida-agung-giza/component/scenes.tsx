import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["146,6 M", "38 ABAD REKOR"],
    "bab-2": ["±2,3 JT BLOK", "PRESISI"],
    "bab-3": ["PEKERJA TERATA", "KOTA GIZA"],
    "bab-4": ["1 DARI 7", "MASIH BERDIRI"],
    "vonis": ["±2560 SM", "146,6 M"],
    "sesudahnya": ["DIPINDAI LAGI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
