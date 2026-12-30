import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["8 KG", "TERBERAT HEWAN"],
    "bab-2": ["1/3 TUBUH", "KEPALA RAKSASA"],
    "bab-3": ["KLIK SONAR", "BERMIL JAUH"],
    "bab-4": ["MATRILINEAL SOSIAL", "KOMPLEKS"],
    "vonis": ["OTAK 8KG"],
    "sesudahnya": ["SPERMACETI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
