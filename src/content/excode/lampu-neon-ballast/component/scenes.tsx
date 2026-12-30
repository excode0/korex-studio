import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["FILAMEN PANAS", "STARTER MUNGIL"],
    "bab-2": ["LONJAKAN TINGGI", "GAS TERIONISASI"],
    "bab-3": ["FOSFOR BERCAHAYA", "PUTIH TERANG"],
    "bab-4": ["STABIL ARUS", "BALLAST JAGA"],
    "vonis": ["NEON"],
    "sesudahnya": ["FLUORESEN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
