import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TAK TERBANG", "BEO SATU-SATUNYA"],
    "bab-2": ["BOOMING JAUH", "FREKUENSI RENDAH"],
    "bab-3": ["ARENA LEK", "PUNCAK BUKIT"],
    "bab-4": ["200 EKOR", "PEMULIHAN INTENSIF"],
    "vonis": ["BOOMING"],
    "sesudahnya": ["KAKAPO"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
