import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MASUK TENGAH", "TARIK HISAP"],
    "bab-2": ["LEMPAR KECEPATAN", "JADI TEKANAN"],
    "bab-3": ["NAIK TANGKI", "KERAN TERALIRI"],
    "bab-4": ["PRIMING WAJIB", "SEGEL AMAN"],
    "vonis": ["SENTRIFUGAL"],
    "sesudahnya": ["IMPELER"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
