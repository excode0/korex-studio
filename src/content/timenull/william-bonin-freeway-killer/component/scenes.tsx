import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1968–80", "PEMUDA HILANG"],
    "bab-2": ["1980", "LOLOS 2 KORBAN"],
    "bab-3": ["2 VONIS MATI", "CALIFORNIA"],
    "bab-4": ["1996", "SAN QUENTIN"],
    "vonis": ["2 VONIS MATI", "21 ATRIBUSI"],
    "sesudahnya": ["1968–96"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
