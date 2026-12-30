import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SARANG BANJIR", "TERANCAM"],
    "bab-2": ["KAITKAN RAHANG", "LEMBARAN HIDUP"],
    "bab-3": ["BERMINGGU", "BERGILIRAN NAIK"],
    "bab-4": ["SURUT BANJIR", "KOLONI HIDUP"],
    "vonis": ["RAKIT HIDUP"],
    "sesudahnya": ["SOLENOPSIS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
