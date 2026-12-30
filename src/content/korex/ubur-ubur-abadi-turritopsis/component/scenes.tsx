import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["DEWASA", "TERSUDUT MAUT"],
    "bab-2": ["BALIK POLIP", "TRANSDIFERENSIASI"],
    "bab-3": ["ULANG SIKLUS", "TUMBUH LAGI"],
    "bab-4": ["TEORETIS", "RENTAN ALAM"],
    "vonis": ["ABADI"],
    "sesudahnya": ["TRANSDIFERENSIASI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
