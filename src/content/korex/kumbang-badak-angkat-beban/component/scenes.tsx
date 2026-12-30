import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TERBERAT", "SERANGGA BUMI"],
    "bab-2": ["850 KALI", "REKOR ANGKAT"],
    "bab-3": ["DUEL TANDUK", "SELEKSI SEKSUAL"],
    "bab-4": ["HUKUM SKALA", "KECIL KUAT"],
    "vonis": ["850 KALI"],
    "sesudahnya": ["TERKUAT RELATIF"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
