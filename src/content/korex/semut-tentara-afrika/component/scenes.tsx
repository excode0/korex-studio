import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["NOMADEN", "TANPA SARANG TETAP"],
    "bab-2": ["SAPUAN HARIAN", "SEMUA DIMAKAN"],
    "bab-3": ["PRAJURIT BESAR", "PENGAMAN GELOMBANG"],
    "bab-4": ["PEMBERSIH ALAMI", "JASA DESA"],
    "vonis": ["SERBUAN"],
    "sesudahnya": ["NOMADEN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
