import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["ASAP PENHAP", "DAPUR RUMAH"],
    "bab-2": ["HISAP KUAT", "MASUK KISI-KISI"],
    "bab-3": ["DORONG KELUAR", "SALURAN DINDING"],
    "bab-4": ["BEBAS MINYAK", "BERSIHKAN KISI"],
    "vonis": ["HISAP"],
    "sesudahnya": ["EXHAUST"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
