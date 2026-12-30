import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["JARUM PEGAS", "TUTUP RAPAT"],
    "bab-2": ["TEKAN TURUN", "UDARA MASUK"],
    "bab-3": ["DARI DALAM", "SEGEL RAPAT"],
    "bab-4": ["TUTUP PELINDUNG", "BUKAN PENAHAN"],
    "vonis": ["PRESTA"],
    "sesudahnya": ["JARUM"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
