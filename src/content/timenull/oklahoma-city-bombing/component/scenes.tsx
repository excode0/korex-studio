import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["09.02", "168 tewas"],
    "bab-2": ["ditahan", "90 menit"],
    "bab-3": ["vonis mati federal", "Waco"],
    "bab-4": ["Terre Haute", "2001"],
    "bab-5": ["168 kursi", "09.02"],
    "vonis": ["McVeigh dieksekusi. Nichols seumur hidup."],
    "sesudahnya": ["Kursi-kursi kosong itu."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
