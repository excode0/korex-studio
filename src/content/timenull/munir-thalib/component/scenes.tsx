import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["GA-974", "kopi", "meninggal"],
    "bab-2": ["arsenik", "pembunuhan"],
    "bab-3": ["TPFG", "Muchdi"],
    "bab-4": ["Pollycarpus", "dakwaan"],
    "bab-5": ["dibebaskan", "tidak ada vonis"],
    "bab-6": ["belum ada putusan", "cermin"],
    "vonis": ["Eksekutor divonis. Pemesan: misteri."],
    "sesudahnya": ["Belum selesai."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
