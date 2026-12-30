import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SATU RATU", "SUPERORGANISME"],
    "bab-2": ["TAK NYERI", "SUBSTANSI P HILANG"],
    "bab-3": ["30+ TAHUN", "TAK MENUA"],
    "bab-4": ["RESISTEN KANKER", "MODEL RISET"],
    "vonis": ["EUSOSIAL"],
    "sesudahnya": ["TIKUS TELANJANG"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
