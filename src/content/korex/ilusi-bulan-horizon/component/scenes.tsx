import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["UKURAN SAMA", "FOTO"],
    "bab-2": ["KONTEKS", "KOREKSI"],
    "bab-3": ["POLOS", "NORMAL"],
    "bab-4": ["TEBAKAN", "SISTEM"],
    "vonis": ["UKURAN SAMA", "ILUSI"],
    "sesudahnya": ["KOMPOSISI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
