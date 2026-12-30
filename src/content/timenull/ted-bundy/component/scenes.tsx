import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Seattle", "hilang"],
    "bab-2": ["Sammamish", "Ted"],
    "bab-3": ["DaRonch", "Utah"],
    "bab-4": ["kabur", "Colorado"],
    "bab-5": ["Chi Omega", "FSU"],
    "bab-6": ["1989", "30 pembunuhan"],
    "vonis": ["Tiga hukuman mati. Satu eksekusi."],
    "sesudahnya": ["Profiling lahir dari sini."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
