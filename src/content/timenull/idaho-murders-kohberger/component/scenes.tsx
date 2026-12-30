import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["King Road", "empat mahasiswa"],
    "bab-2": ["silsilah DNA", "Pennsylvania"],
    "bab-3": ["Boise", "plea"],
    "bab-4": ["mengaku bersalah", "empat seumur hidup"],
    "vonis": ["Mengaku bersalah: 4 seumur hidup."],
    "sesudahnya": ["King Road dibongkar."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
