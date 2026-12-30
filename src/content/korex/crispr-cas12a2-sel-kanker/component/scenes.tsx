import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["CRISPR KLASIK", "POTONG SATU TITIK"],
    "bab-2": ["TERKENALI", "DNA HANCUR MASSAL"],
    "bab-3": ["2026", "KULTUR SEL"],
    "bab-4": ["TARGET SELEKTIF", "BELUM KLINIS"],
    "vonis": ["IN VITRO", "2026"],
    "sesudahnya": ["TAHAP AWAL"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
