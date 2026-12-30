import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Hopewell", "US$50.000"],
    "bab-2": ["tebusan", "Bronx"],
    "bab-3": ["12 Mei", "pembunuhan"],
    "bab-4": ["Hauptmann", "garasi"],
    "bab-5": ["Flemington", "mati"],
    "bab-6": ["eksekusi", "1936"],
    "vonis": ["Hauptmann divonis mati."],
    "sesudahnya": ["Hukum penculikan berubah."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
