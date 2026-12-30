import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["koma", "kemarahan"],
    "bab-2": ["LHKPN", "KPK"],
    "bab-3": ["tersangka", "disita"],
    "bab-4": ["14 tahun", "12 tahun"],
    "bab-5": ["reformasi", "audit massal"],
    "vonis": ["Ayah 14 tahun. Anak 12."],
    "sesudahnya": ["David pulih. Sistem berubah."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
