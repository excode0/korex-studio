import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["RODA TANGAN", "PUTAR MOTOR"],
    "bab-2": ["NAIK TURUN", "TUSUKAN CEPAT"],
    "bab-3": ["KAIT MENANGKAP", "JAHITAN KUNCI"],
    "bab-4": ["UMPAN OTOMATIS", "JAHIT CEPAT"],
    "vonis": ["MESIN JAHIT"],
    "sesudahnya": ["TUSUKAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
