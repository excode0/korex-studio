import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["POTONGAN SEGMEN", "MULTI-KUALITAS"],
    "bab-2": ["UKUR THROUGHPUT", "PILIH KUALITAS"],
    "bab-3": ["HLS APPLE", "DASH MPEG"],
    "bab-4": ["TURUN SESAAT", "NAIK BERTAHAP"],
    "vonis": ["HLS", "DASH"],
    "sesudahnya": ["ADAPTIF TERUS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
