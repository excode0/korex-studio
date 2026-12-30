import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1984", "IKLAN BARIS"],
    "bab-2": ["1984", "MELARIKAN DIRI"],
    "bab-3": ["VONIS MATI", "BERJENJANG"],
    "bab-4": ["2019", "KURSI LISTRIK"],
    "vonis": ["10 KORBAN", "EKSEKUSI"],
    "sesudahnya": ["1984"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
