import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Bjorka", "forum gelap"],
    "bab-2": ["279 juta", "diperdebatkan"],
    "bab-3": ["MAH", "tidak ada vonis"],
    "bab-4": ["UU 27/2022", "sanksi"],
    "bab-5": ["Pusat Data Nasional", "belum tertangkap"],
    "vonis": ["Belum ada vonis Bjorka."],
    "sesudahnya": ["Server aman?"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
