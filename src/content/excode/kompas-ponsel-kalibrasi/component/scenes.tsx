import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TIGA SUMBU", "ELEKTRONIK MURNI"],
    "bab-2": ["DISTORSI LOKAL", "PANAH KELIRU"],
    "bab-3": ["DELAPAN PUTAR", "KOREKSI PETA"],
    "bab-4": ["KALIBRASI ULANG", "LINGKUNGAN BARU"],
    "vonis": ["KOMPAS"],
    "sesudahnya": ["DELAPAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
