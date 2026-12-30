import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SATU ALIRAN", "CELAH"],
    "bab-2": ["TERSEMBUNYI", "DIIKUTI"],
    "bab-3": ["BOCOR", "ALAT TAK SAH"],
    "bab-4": ["BERLAPIS", "BELUM TUNTAS"],
    "vonis": ["OWASP", "INJEKSI"],
    "sesudahnya": ["MITIGASI AKTIF"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
