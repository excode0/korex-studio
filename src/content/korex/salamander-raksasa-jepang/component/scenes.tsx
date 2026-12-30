import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1,5 METER", "25 KG"],
    "bab-2": ["100+ TAHUN", "HIDUP PANJANG"],
    "bab-3": ["DIAM DASAR", "SERGAP MALAM"],
    "bab-4": ["MONUMEN NASIONAL", "DILINDUNGI"],
    "vonis": ["RAKSASA AMFIBI"],
    "sesudahnya": ["SERATUS TAHUN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
