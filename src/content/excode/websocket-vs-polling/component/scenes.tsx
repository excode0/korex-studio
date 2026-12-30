import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BERTANYA BERULANG", "BOROS KOSONG"],
    "bab-2": ["SATU KONEKSI", "DUA ARAH"],
    "bab-3": ["PING BERKALA", "SAMBUNG ULANG"],
    "bab-4": ["POLLING LAMBAT", "WEBSOCKET SEKETIKA"],
    "vonis": ["2 POLA"],
    "sesudahnya": ["PILIH TEPAT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
