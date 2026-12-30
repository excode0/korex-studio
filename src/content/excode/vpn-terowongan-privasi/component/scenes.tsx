import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TERENKRIPSI", "AMPLOP"],
    "bab-2": ["IP SERVER", "LOKASI SEMU"],
    "bab-3": ["PINDAH PERCAYA", "BUKAN ANONIM PENUH"],
    "bab-4": ["COOKIE", "LOGIN"],
    "vonis": ["TUNNEL", "IP SERVER"],
    "sesudahnya": ["WIREGUARD"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
