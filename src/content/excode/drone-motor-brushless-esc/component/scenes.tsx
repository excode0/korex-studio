import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TANPA SIKAT", "TAK AUS MEKANIS"],
    "bab-2": ["KOMUTASI ELEKTRONIK", "GANTI SIKAT"],
    "bab-3": ["MILIDETIK KOORDINASI", "EMPAT MOTOR SERENTAK"],
    "bab-4": ["THRUST NAIK", "PROPELER DORONG"],
    "vonis": ["BRUSHLESS"],
    "sesudahnya": ["ESC"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
