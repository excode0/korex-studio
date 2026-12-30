import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MUSIM DINGIN", "STRATEGI MUSTAHIL"],
    "bab-2": ["ATAS KAKI", "HANGAT PERUT"],
    "bab-3": ["2 BULAN LAPAR", "LEMAK CADANGAN"],
    "bab-4": ["KERUMUNAN", "TAHAN BADAI"],
    "vonis": ["PENGERAM JANTAN"],
    "sesudahnya": ["MUSIM DINGIN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
