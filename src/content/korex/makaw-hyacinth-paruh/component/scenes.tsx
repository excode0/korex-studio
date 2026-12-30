import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TERBESAR BEO", "BIRU ELEKTRIK"],
    "bab-2": ["KACANG PALMA", "MONOPOLI MAKANAN"],
    "bab-3": ["TERKUAT GIGIT", "REKOR BEO"],
    "bab-4": ["TERANCAM", "BURUNG PELIHARAAN"],
    "vonis": ["PARUH KUAT"],
    "sesudahnya": ["HYACINTH"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
