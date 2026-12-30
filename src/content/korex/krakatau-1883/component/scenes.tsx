import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["27 AGUSTUS 1883", "VEI 6"],
    "bab-2": ["BELASAN METER", "±36.000 KORBAN"],
    "bab-3": ["4.800 KM", "GELOMBANG BUNYI GLOBAL"],
    "bab-4": ["AEROSOL SULFAT", "IKLIM DINGIN"],
    "bab-5": ["ANAK KRAKATAU", "MASIH TUMBUH"],
    "vonis": ["KALDERA", "GUNUNG BARU"],
    "sesudahnya": ["300+ METER"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
