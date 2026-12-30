import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["IP + PORT", "PROTOKOL"],
    "bab-2": ["DEFAULT-DENY", "IZIN EKSPLISIT"],
    "bab-3": ["STATEFUL", "INGAT KONEKSI"],
    "bab-4": ["NGFW", "INSPEKSI APLIKASI"],
    "vonis": ["DENY", "STATEFUL"],
    "sesudahnya": ["BERLAPIS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
