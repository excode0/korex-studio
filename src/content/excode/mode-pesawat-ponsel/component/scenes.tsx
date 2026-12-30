import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MEMANCAR TERUS", "DAYA MENINGKAT"],
    "bab-2": ["FASE KRITIS", "WAJIB MATI"],
    "bab-3": ["SATU SAKELAR", "SEMUA RADIO"],
    "bab-4": ["SEBAGIAN BOLEH", "IKUTI AWAK"],
    "vonis": ["MODE PESAWAT"],
    "sesudahnya": ["IKUTI ATURAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
