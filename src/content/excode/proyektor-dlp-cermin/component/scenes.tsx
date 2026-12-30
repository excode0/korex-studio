import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["LEBIH KECIL RAMBUT", "JUTAAN CERMIN"],
    "bab-2": ["ON OFF", "RIBUAN KALI"],
    "bab-3": ["RODA WARNA", "MONOKROM JADI WARNA"],
    "bab-4": ["MIKRO KE MAKRO", "GAMBAR RAKSASA"],
    "vonis": ["DLP"],
    "sesudahnya": ["CERMIN MIKRO"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
