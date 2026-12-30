import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KETIK SEKALI", "TERSIMPAN LOKAL"],
    "bab-2": ["SATU KLIK", "TERISI SERENTAK"],
    "bab-3": ["SIDIK JARI", "GERBANG KARTU"],
    "bab-4": ["TINJAU BERKALA", "HAPUS USANG"],
    "vonis": ["AUTOFILL"],
    "sesudahnya": ["PROFIL"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
