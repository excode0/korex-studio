import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["HISAP MASUK", "TABUNG PANJANG"],
    "bab-2": ["PUTAR CEPAT", "LEMPAR DINDING"],
    "bab-3": ["DEBU TURUN", "UDARA NAIK"],
    "bab-4": ["TANPA KANTONG", "KOSONGKAN LUAR"],
    "vonis": ["SIKLON"],
    "sesudahnya": ["PUTAR PISAH"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
