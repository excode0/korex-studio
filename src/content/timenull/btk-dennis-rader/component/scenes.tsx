import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Otero", "BTK"],
    "bab-2": ["10 korban", "teladan"],
    "bab-3": ["disket", "jebakan"],
    "bab-4": ["metadata", "Dennis Rader"],
    "bab-5": ["mengaku", "175 tahun"],
    "vonis": ["10 seumur hidup berturut-turut."],
    "sesudahnya": ["Wichita bernapas."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
