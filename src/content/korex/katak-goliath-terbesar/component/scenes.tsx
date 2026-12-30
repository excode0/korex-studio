import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["3 KG", "TERBESAR DUNIA"],
    "bab-2": ["SARANG BATU", "OLEH JANTAN"],
    "bab-3": ["TERANCAM PUNAH", "HUTAN MENYUSUT"],
    "bab-4": ["TAK TERTANDINGI", "IKON KONSERVASI"],
    "vonis": ["3 KG"],
    "sesudahnya": ["GOLIATH"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
