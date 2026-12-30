import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["ISOLATOR DIAM", "TEGANGAN NORMAL"],
    "bab-2": ["LONJAKAN DATANG", "NANODETIK CEPAT"],
    "bab-3": ["CENGKERAM ALIR", "BUANG KE TANAH"],
    "bab-4": ["UMUR HABIS", "GANTI SEGERA"],
    "vonis": ["SURGE"],
    "sesudahnya": ["MOV"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
