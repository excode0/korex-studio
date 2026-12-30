import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["300+ KLAIM", "ANDES"],
    "bab-2": ["3 VONIS", "1981"],
    "bab-3": ["1994", "BEBAS"],
    "bab-4": ["TAK DIKETAHUI", "PASCA-1994"],
    "vonis": ["3 VONIS", "KLAIM 300+"],
    "sesudahnya": ["KLAIM VS VONIS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
