import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["RATUSAN NOZZLE", "LUBANG MUNGIL"],
    "bab-2": ["THERMAL UAP", "PIEZO GETAR"],
    "bab-3": ["SAPUAN BOLAK", "TITIK MENYATU"],
    "bab-4": ["JUTAAN TITIK", "HALAMAN UTUH"],
    "vonis": ["INKJET"],
    "sesudahnya": ["NOZZLE"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
