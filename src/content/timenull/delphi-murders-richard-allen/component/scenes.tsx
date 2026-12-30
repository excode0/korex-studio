import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Monon Bridge", "video"],
    "bab-2": ["Bridge Guy", "Down the hill"],
    "bab-3": ["Allen", "peluru"],
    "bab-4": ["130 tahun", "2024"],
    "vonis": ["Allen: 130 tahun penjara."],
    "sesudahnya": ["Untuk Abby & Libby."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
