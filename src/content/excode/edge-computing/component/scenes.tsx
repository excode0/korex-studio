import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["JARAK MAKAN WAKTU", "LATENSI"],
    "bab-2": ["RATUSAN KOTA", "RUTE TERDEKAT"],
    "bab-3": ["CDN CACHE", "EDGE EKSEKUSI"],
    "bab-4": ["RINGAN KE TEPI", "BERAT KE PUSAT"],
    "vonis": ["EDGE", "CDN"],
    "sesudahnya": ["TERSERBAR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
