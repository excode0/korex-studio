import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["HOTEL ALAM", "SATU POHON SAJA"],
    "bab-2": ["HUJAN ACORN", "MAKANAN HUTAN"],
    "bab-3": ["RUMAH BERONGGA", "KOTA EKOLOGI"],
    "bab-4": ["TERKAYA TEMPERATE", "KOTA EKOLOGI"],
    "vonis": ["OAK"],
    "sesudahnya": ["HOTEL"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
