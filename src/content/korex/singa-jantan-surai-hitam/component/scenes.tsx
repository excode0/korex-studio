import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["HITAM SEHAT", "SURAI TEBAL"],
    "bab-2": ["PILIH BETINA", "SURAI GELAP"],
    "bab-3": ["BANTAL LEHER", "PERISAI HIDUP"],
    "bab-4": ["IKLIM SURAI", "TERANG PANAS"],
    "vonis": ["SURAI GELAP"],
    "sesudahnya": ["LEHER JANTAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
