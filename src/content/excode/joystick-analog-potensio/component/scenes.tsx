import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["POROS TUAS", "TERHUBUNG LANGSUNG"],
    "bab-2": ["GESER PROPORSIONAL", "RESISTANSI BERUBAH"],
    "bab-3": ["NETRAL TENGAH", "DUA SUMBU"],
    "bab-4": ["DRIFT STIK", "PENYAKIT AUS"],
    "vonis": ["POTENSIO"],
    "sesudahnya": ["ANALOG"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
