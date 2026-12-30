import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["ANGKA 8", "SARANG GELAP"],
    "bab-2": ["SUDUT = ARAH", "RELATIF MATAHARI"],
    "bab-3": ["DURASI = JARAK", "KILOMETERAN"],
    "bab-4": ["VON FRISCH", "NOBEL 1973"],
    "vonis": ["SUDUT", "DURASI"],
    "sesudahnya": ["DIALEK TARI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
