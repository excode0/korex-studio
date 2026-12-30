import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["mogok", "upah"],
    "bab-2": ["menghilang", "ditemukan"],
    "bab-3": ["sembilan", "direkayasa"],
    "bab-4": ["tidak menyebut", "aktor intelektual"],
    "bab-5": ["Komnas HAM", "pelanggaran"],
    "bab-6": ["Pahlawan Nasional", "tiga puluh tahun"],
    "vonis": ["Vonis tanpa pelaku intelektual."],
    "sesudahnya": ["Namanya tetap ditagih."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
