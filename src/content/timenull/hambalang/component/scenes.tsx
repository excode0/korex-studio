import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Rp 2,5 triliun", "Hambalang"],
    "bab-2": ["KPK", "Kolombia"],
    "bab-3": ["tersangka", "membantah"],
    "bab-4": ["14 tahun", "12 tahun"],
    "bab-5": ["bebas", "remisi", "mangkrak"],
    "vonis": ["Anas 14 tahun. Angelina 12."],
    "sesudahnya": ["Stadion tak jadi."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
