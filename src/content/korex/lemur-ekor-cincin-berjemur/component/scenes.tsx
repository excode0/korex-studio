import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["POSE TEGAK", "PERUT TERBUKA"],
    "bab-2": ["DINGIN MALAM", "HANGAT PAGI"],
    "bab-3": ["EKOR CINCIN", "SEIMBANG POSE"],
    "bab-4": ["BERKELOMPOK", "RITUAL PAGI"],
    "vonis": ["BERJEMUR"],
    "sesudahnya": ["POSE TEGAK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
