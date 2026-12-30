import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["72 DETIK", "30x DERAU"],
    "bab-2": ["1420 MHz", "GARIS HIDROGEN"],
    "bab-3": ["6EQUJ5", "WOW!"],
    "bab-4": ["TIDAK BERULANG", "BELUM TERIDENTIFIKASI"],
    "vonis": ["72 DETIK", "1420 MHz"],
    "sesudahnya": ["TERUS DICARI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
