import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1995", "MURRAH BUILDING"],
    "bab-2": ["1995", "DITANGKAP CEPAT"],
    "bab-3": ["1997", "11 VONIS MATI"],
    "bab-4": ["2001", "TERRE HAUTE"],
    "vonis": ["168 KORBAN", "EKSEKUSI"],
    "sesudahnya": ["1995"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
