import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["LIDAH PANJANG", "MELINGKAR TENGKORAK"],
    "bab-2": ["JANGKAU LARVA", "UJI LENGKET"],
    "bab-3": ["DIPERDEBATKAN", "FUNGSI REDAM"],
    "bab-4": ["KECEPATAN TINGGI", "KEPALA PALU"],
    "vonis": ["LIDAH LINGKAR"],
    "sesudahnya": ["PELATUK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
