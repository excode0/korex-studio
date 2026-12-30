import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["7 METER", "TERBESAR PARI"],
    "bab-2": ["SARING PLANKTON", "MULUT LEBAR"],
    "bab-3": ["KEPAK PERLAHAN", "MELUNCUR ANGGUN"],
    "bab-4": ["LOMPAT KELUAR", "MASIH DIPERDEBATKAN"],
    "vonis": ["MANTA"],
    "sesudahnya": ["7 METER"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
