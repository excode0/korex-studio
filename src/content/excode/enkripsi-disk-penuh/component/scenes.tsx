import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["DICURI FISIK", "DATA BISU"],
    "bab-2": ["SEMUA BIT", "TANPA KECUALI"],
    "bab-3": ["TERBUKA", "TRANSPARAN"],
    "bab-4": ["HILANG KUNCI", "HILANG SEMUA"],
    "vonis": ["FDE"],
    "sesudahnya": ["KUNCI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
