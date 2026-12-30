import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MENGEMBANG", "MENGAPUNG"],
    "bab-2": ["±4°C", "TERPADAT"],
    "bab-3": ["HEKSAGONAL", "RUANG KOSONG"],
    "bab-4": ["ISOLASI", "TETAP CAIR"],
    "vonis": ["±4°C", "Ih"],
    "sesudahnya": ["KEKHASAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
