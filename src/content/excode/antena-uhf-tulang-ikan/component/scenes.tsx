import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TULANG IKAN", "ATAP RUMAH"],
    "bab-2": ["RESONANSI TEPAT", "SETELAN FREKUENSI"],
    "bab-3": ["ARAHKAN TEPAT", "KE MENARA PEMANCAR"],
    "bab-4": ["REFLEKTOR BELAKANG", "KUATKAN TANGKAPAN"],
    "vonis": ["YAGI"],
    "sesudahnya": ["TULANG IKAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
