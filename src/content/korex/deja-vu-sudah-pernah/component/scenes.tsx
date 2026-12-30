import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BARU", "TERASA AKRAB"],
    "bab-2": ["FAMILIARITAS", "TANPA INGATAN"],
    "bab-3": ["POLA MIRIP", "TEORI SPASIAL"],
    "bab-4": ["±⅔ ORANG", "LEBIH MUDA"],
    "vonis": ["FAMILIARITAS"],
    "sesudahnya": ["DITELITI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
