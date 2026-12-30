import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MATRILINEAL", "PEMIMPIN INDUK"],
    "bab-2": ["DIALEK KHAS", "ANTAR KAWANAN"],
    "bab-3": ["TEKNIK KHAS", "DIPELAJARI ANAK"],
    "bab-4": ["GLOBAL SAMUDRA", "BERBUDAYA KHAS"],
    "vonis": ["MATRILINEAL"],
    "sesudahnya": ["DIALEK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
