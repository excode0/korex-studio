import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["POTONG DAUN", "BUKAN DIMAKAN"],
    "bab-2": ["PULP DAUN", "TUBUH BUAH"],
    "bab-3": ["PULUHAN JUTA TAHUN", "SEBELUM MANUSIA"],
    "bab-4": ["KETERGANTUNGAN", "TAK TERPISAH"],
    "vonis": ["PETANI PURBA"],
    "sesudahnya": ["KEBUN JAMUR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
