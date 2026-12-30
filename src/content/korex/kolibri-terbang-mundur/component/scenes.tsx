import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["80 KALI", "PER DETIK"],
    "bab-2": ["MELAYANG DIAM", "JILAT NEKTAR"],
    "bab-3": ["MUNDUR SATU-SATUNYA", "BAHU PUTAR"],
    "bab-4": ["1200 DENYUT", "METABOLISME EKSTREM"],
    "vonis": ["TERBANG MUNDUR"],
    "sesudahnya": ["KOLIBRI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
