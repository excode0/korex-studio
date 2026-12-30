import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BENTUK U", "BORGOL BAJA"],
    "bab-2": ["PALANG TUTUP", "LOOP TERTUTUP"],
    "bab-3": ["LAMBAT POTONG", "BERISIK BESAR"],
    "bab-4": ["RANGKA TERKUNCI", "PELAJARAN DASAR"],
    "vonis": ["U-LOCK"],
    "sesudahnya": ["BORGOL"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
