import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["3–4 TAHUN", "KOSONG NARATIF"],
    "bab-2": ["HIPPOCAMPUS", "BELUM MATANG"],
    "bab-3": ["BAHASA", "EPISODIK"],
    "bab-4": ["IMPLISIT", "KESAN BERTAHAN"],
    "vonis": ["3–4 TAHUN", "IMPLISIT"],
    "sesudahnya": ["ALBUM KELUARGA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
