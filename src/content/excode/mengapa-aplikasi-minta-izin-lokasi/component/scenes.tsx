import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["LAYANAN LOKAL", "FUNGSIONAL"],
    "bab-2": ["PRESISI GPS", "PERKIRAAN AREA"],
    "bab-3": ["SAAT DIPAKAI", "BUKAN SELALU"],
    "bab-4": ["TINJAU BERKALA", "CABUT TAK PERLU"],
    "vonis": ["PRESISI?", "PERKIRAAN?"],
    "sesudahnya": ["TINJAU IZIN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
