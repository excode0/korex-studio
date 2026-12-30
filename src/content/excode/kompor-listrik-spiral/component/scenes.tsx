import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["ARUS MASUK", "NIKROM PANAS"],
    "bab-2": ["ORANYE MENYALA", "KERJA PENUH"],
    "bab-3": ["KONTAK DASAR", "KALOR MERAMBAT"],
    "bab-4": ["SEBAGIAN TERBUANG", "BOROS PANAS"],
    "vonis": ["NIKROM"],
    "sesudahnya": ["SPIRAL ORANYE"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
