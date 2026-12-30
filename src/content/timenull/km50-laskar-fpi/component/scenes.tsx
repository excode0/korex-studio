import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KM 50", "tewas"],
    "bab-2": ["bela diri", "eksekusi"],
    "bab-3": ["Komnas HAM", "diperdebatkan"],
    "bab-4": ["2 tahun", "tuntutan"],
    "bab-5": ["dibubarkan", "belum tertutup"],
    "vonis": ["Dua polisi: 2 tahun."],
    "sesudahnya": ["Enam nama tidak pulang."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
