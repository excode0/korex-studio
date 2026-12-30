import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SATU PULSA", "PER PUTARAN"],
    "bab-2": ["FREKUENSI PULSA", "JADI KECEPATAN"],
    "bab-3": ["JUMLAH PUTARAN", "JADI JARAK"],
    "bab-4": ["HEMAT BERTAHUN", "DAYA MUNGIL"],
    "vonis": ["REED"],
    "sesudahnya": ["MAGNET"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
