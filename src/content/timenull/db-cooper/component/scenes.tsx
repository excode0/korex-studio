import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["bom palsu", "US$200.000"],
    "bab-2": ["36 penumpang", "parasut"],
    "bab-3": ["1.000 tersangka", "tanpa dakwaan"],
    "bab-4": ["1980", "Columbia"],
    "bab-5": ["FBI", "ditutup 2016"],
    "vonis": ["Tidak ada vonis. Tidak ada nama."],
    "sesudahnya": ["Pintu pesawat berubah selamanya."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
