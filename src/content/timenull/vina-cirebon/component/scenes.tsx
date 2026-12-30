import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["ditemukan", "geng motor"],
    "bab-2": ["delapan", "diperdebatkan"],
    "bab-3": ["seumur hidup", "inkrah"],
    "bab-4": ["Pegi Setiawan", "digugat"],
    "bab-5": ["tidak sah", "bebas"],
    "bab-6": ["audit bukti", "belum ditutup"],
    "vonis": ["Delapan inkrah. Satu bebas prosedural."],
    "sesudahnya": ["Belum ada kata akhir."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
