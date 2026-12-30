import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["LARVA ABADI", "INSANG LUAR"],
    "bab-2": ["BLASTEMA", "TUMBUH SEMPURNA"],
    "bab-3": ["SARAF PUSAT", "PULIH FUNGSI"],
    "bab-4": ["MODEL MANUSIA", "TERAPI MASA DEPAN"],
    "vonis": ["AXOLOTL"],
    "sesudahnya": ["REGENERASI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
