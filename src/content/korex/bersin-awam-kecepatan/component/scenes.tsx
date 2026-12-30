import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["AWAN TURBULEN", "BUKAN GARIS"],
    "bab-2": ["7–8 M", "MIT 2014"],
    "bab-3": ["PULUHAN µm", "MELAYANG LAMA"],
    "bab-4": ["Fisika FLUIDA", "MODEL BARU"],
    "vonis": ["7–8 M", "2014"],
    "sesudahnya": ["AEROSOL"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
