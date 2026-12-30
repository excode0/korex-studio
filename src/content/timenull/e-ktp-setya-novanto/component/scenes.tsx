import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Rp 5,9 triliun", "Rp 2,3 triliun"],
    "bab-2": ["KPK", "Ketua DPR"],
    "bab-3": ["perantara", "fee"],
    "bab-4": ["15 tahun", "inkrah"],
    "bab-5": ["dibagi ramai-ramai", "termahal"],
    "vonis": ["Novanto: 15 tahun."],
    "sesudahnya": ["Kartu kecil, harga besar."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
