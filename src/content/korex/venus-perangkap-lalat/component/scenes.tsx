import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["DAUN PERANGKAP", "BUKU BERGIGI"],
    "bab-2": ["DUA SENTUH", "JEPRET CEPAT"],
    "bab-3": ["CERNA ENZIM", "NITROGEN MANGSA"],
    "bab-4": ["TANAH MISKIN", "GURU EVOLUSI"],
    "vonis": ["JEPRET"],
    "sesudahnya": ["DUA SENTUHAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
