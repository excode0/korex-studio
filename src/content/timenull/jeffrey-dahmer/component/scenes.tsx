import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1978", "sembilan tahun"],
    "bab-2": ["Milwaukee", "bau busuk"],
    "bab-3": ["Konerak", "911"],
    "bab-4": ["borgol", "polaroid"],
    "bab-5": ["15 seumur hidup", "16"],
    "bab-6": ["Scarver", "1994"],
    "vonis": ["16 seumur hidup. Mati tanpa eksekusi."],
    "sesudahnya": ["Apartemen itu dibongkar."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
