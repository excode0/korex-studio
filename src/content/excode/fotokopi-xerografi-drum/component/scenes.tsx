import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MUATAN SERAGAM", "KANVAS KOSONG"],
    "bab-2": ["CAHAYA HAPUS", "GELAP BERTAHAN"],
    "bab-3": ["TONER MENEMPEL", "POLA KASAT"],
    "bab-4": ["LEBUR PERMANEN", "SALINAN KELUAR"],
    "vonis": ["XERO"],
    "sesudahnya": ["DRUM"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
