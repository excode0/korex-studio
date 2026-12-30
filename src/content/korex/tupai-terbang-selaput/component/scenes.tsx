import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PATAGIUM", "PARASUT KULIT"],
    "bab-2": ["PULUHAN METER", "TANPA KEPAK"],
    "bab-3": ["DARAT TEGAK", "BANTALAN AMAN"],
    "bab-4": ["NOKTURNAL", "PENJELAJAH MALAM"],
    "vonis": ["PATAGIUM"],
    "sesudahnya": ["LUNCUR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
