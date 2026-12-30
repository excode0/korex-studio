import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["13.40", "51 tewas"],
    "bab-2": ["Ardern", "berkabung"],
    "bab-3": ["mengaku bersalah", "tanpa parole"],
    "bab-4": ["Royal Commission", "daring"],
    "bab-5": ["kindness"],
    "vonis": ["Seumur hidup tanpa parole — yang pertama di NZ."],
    "sesudahnya": ["51 nama, tiap 15 Maret."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
