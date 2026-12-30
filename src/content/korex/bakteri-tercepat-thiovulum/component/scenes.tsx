import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2 MM/DETIK", "2X REKOR"],
    "bab-2": ["900 FLAGELA", "SEREMPAK"],
    "bab-3": ["MEMBRAN LIPAT", "OKSIGEN+SULFUR"],
    "bab-4": ["KOLEKTIF", "SETENGAH METER"],
    "vonis": ["2 MM/DETIK", "900"],
    "sesudahnya": ["PRACETAK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
