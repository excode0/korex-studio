import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MEANDER", "BAWAAN ALIRAN"],
    "bab-2": ["LUAR EROSI", "DALAM ENDAPAN"],
    "bab-3": ["OXBOW LAKE", "TAPAL KUDA"],
    "bab-4": ["BERGESER TERUS", "PETA HISTORIS"],
    "vonis": ["MEANDER"],
    "sesudahnya": ["OXBOW LAKE"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
