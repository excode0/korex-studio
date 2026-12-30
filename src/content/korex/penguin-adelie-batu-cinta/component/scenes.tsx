import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["KERIKIL TERINDAH", "DIPILIH JANTAN"],
    "bab-2": ["DITERIMA BETINA", "IKATAN TERBENTUK"],
    "bab-3": ["SARANG BATU", "BERDUA MEMBANGUN"],
    "bab-4": ["CURI BATU", "EKONOMI KOLONI"],
    "vonis": ["KERIKIL CINTA"],
    "sesudahnya": ["LAMARAN BATU"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
