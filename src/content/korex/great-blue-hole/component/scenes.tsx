import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
  "bab-1": [
    "±318 meter",
    "3 lapangan bola",
    "Lighthouse Reef"
  ],
  "bab-2": [
    "Zaman es",
    "Air melarutkan kapur",
    "Gua raksasa"
  ],
  "bab-3": [
    "Laut naik",
    "Atap runtuh",
    "Air tenang = gelap"
  ],
  "bab-4": [
    "±124 meter",
    "40 lantai",
    "Stalaktit"
  ],
  "vonis": [
    "Jendela zaman es",
    "Gua tenggelam"
  ],
  "sesudahnya": [
    "UNESCO 1996",
    "Setetes tinta di laut biru"
  ]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
