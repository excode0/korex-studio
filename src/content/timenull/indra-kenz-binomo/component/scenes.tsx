import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Binomo", "afiliator"],
    "bab-2": ["tersangka", "ditahan"],
    "bab-3": ["disita", "puluhan ribu"],
    "bab-4": ["10 tahun", "bersalah"],
    "bab-5": ["blokir", "efek jera"],
    "vonis": ["Indra Kenz: 10 tahun."],
    "sesudahnya": ["83.000 orang menunggu."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
