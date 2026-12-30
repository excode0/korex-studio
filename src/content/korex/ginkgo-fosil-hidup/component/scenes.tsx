import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["270 JT TAHUN", "FOSIL KIPAS"],
    "bab-2": ["SATU TERSISA", "GENUS LAIN PUNAH"],
    "bab-3": ["KUIL MENYELAMATKAN", "HAMPIR LENYAP"],
    "bab-4": ["POHON KOTA", "GLOBAL"],
    "vonis": ["FOSIL HIDUP"],
    "sesudahnya": ["GINKGO"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
