import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["41 DIAKUI", "1969–80"],
    "bab-2": ["3 DAKWAAN", "BUKTI KUAT"],
    "bab-3": ["1981", "VONIS MATI"],
    "bab-4": ["1998", "EKSEKUSI"],
    "vonis": ["3 VONIS", "41 KLAIM"],
    "sesudahnya": ["1998"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
