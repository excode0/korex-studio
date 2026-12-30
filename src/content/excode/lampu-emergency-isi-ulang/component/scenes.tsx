import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TERISI PENUH", "SIAGA DIAM"],
    "bab-2": ["PADAM NYALA", "OTOMATIS SEDETIK"],
    "bab-3": ["JAM-JAMAN NYALA", "BATERAI TOPANG"],
    "bab-4": ["KEMBALI ISI", "SIKLUS ABADI"],
    "vonis": ["DARURAT"],
    "sesudahnya": ["OTOMATIS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
