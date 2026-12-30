import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["mengaji", "sawit"],
    "bab-2": ["Presiden", "tujuh pelaku"],
    "bab-3": ["hukuman mati", "seumur hidup"],
    "bab-4": ["PP 11/2017", "kebiri kimia"],
    "bab-5": ["perlindungan anak", "undang-undang"],
    "vonis": ["Hukuman mati dijatuhkan."],
    "sesudahnya": ["Dua nama, satu undang-undang."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
