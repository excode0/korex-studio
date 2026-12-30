import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["202", "Legian"],
    "bab-2": ["terbesar", "berduka"],
    "bab-3": ["Amrozi", "plat nomor"],
    "bab-4": ["vonis mati", "Hambali"],
    "bab-5": ["Nusa Kambangan", "Ground Zero"],
    "bab-6": ["202 nama", "peringatan"],
    "vonis": ["Tiga terpidana mati dieksekusi."],
    "sesudahnya": ["202 nama di Kuta."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
