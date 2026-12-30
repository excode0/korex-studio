import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2009", "SNOWBALL"],
    "bab-2": ["VARIASI BEBAS", "IMPROVISASI"],
    "bab-3": ["TEMPO BERUBAH", "TETAP SINKRON"],
    "bab-4": ["SOSIAL VOKAL", "BUKAN EKskLUSIF MANUSIA"],
    "vonis": ["SNOWBALL"],
    "sesudahnya": ["IRAMA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
