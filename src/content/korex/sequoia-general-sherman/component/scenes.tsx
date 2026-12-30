import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["83 M", "1487 M3"],
    "bab-2": ["2000+ THN", "TAHAN API"],
    "bab-3": ["1890", "DILINDUNGI"],
    "bab-4": ["SATU POHON", "TAK TERTANDINGI"],
    "vonis": ["GENERAL SHERMAN"],
    "sesudahnya": ["83 METER"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
