import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Brentwood", "95 juta"],
    "bab-2": ["Bronco", "ditunda"],
    "bab-3": ["Trial of the Century", "sarung tangan"],
    "bab-4": ["Not guilty", "bebas"],
    "bab-5": ["US$33,5 juta", "bertanggung jawab"],
    "bab-6": ["Nevada", "2017", "2024"],
    "vonis": ["Pidana: bebas. Perdata: bertanggung jawab."],
    "sesudahnya": ["Sidang yang mengubah TV."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
