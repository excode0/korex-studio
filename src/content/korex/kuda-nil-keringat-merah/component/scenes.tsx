import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BUKAN DARAH", "REMBESAN MERAH"],
    "bab-2": ["PIGMEN MERAH", "ANTI ULTRAUNGU"],
    "bab-3": ["ANTIBAKTERI KUAT", "PENYEMBUH LUKA"],
    "bab-4": ["GUNDUL TEBAL", "ADAPTASI KULIT"],
    "vonis": ["HIPPOSUDORIK"],
    "sesudahnya": ["TABIR SURYA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
