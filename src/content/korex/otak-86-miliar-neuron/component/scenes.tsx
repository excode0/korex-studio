import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["100 M ANGGARAN", "EKSTRAPOLASI KASAR"],
    "bab-2": ["ISOTROPIK", "DIHITUNG INTI"],
    "bab-3": ["±86 M", "±85 M GLIA"],
    "bab-4": ["69 M SEREBELUM", "16 M KORTEKS"],
    "vonis": ["±86 M", "2009"],
    "sesudahnya": ["REVISI TOTAL"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
