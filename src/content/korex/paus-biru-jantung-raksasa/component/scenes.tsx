import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["±30 M", "170+ TON"],
    "bab-2": ["±180 KG", "AORTA RAKSASA"],
    "bab-3": ["±8 BPM", "MONTEREY BAY 2019"],
    "bab-4": ["LIDAH RAKSASA", "MAKAN KRIL"],
    "vonis": ["±30 M", "±180 KG"],
    "sesudahnya": ["DILINDUNGI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
