import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["GREY MAN", "NEW YORK"],
    "bab-2": ["GRACE BUDD", "1928"],
    "bab-3": ["1935", "VONIS MATI"],
    "bab-4": ["1936", "SING SING"],
    "vonis": ["1 VONIS", "KLAIM BESAR"],
    "sesudahnya": ["KLAIM VS VONIS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
