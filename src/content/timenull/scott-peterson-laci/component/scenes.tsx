import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2002", "MODESTO"],
    "bab-2": ["2003", "DITEMUKAN"],
    "bab-3": ["2004", "VONIS BERSALAH"],
    "bab-4": ["2020", "MATI DIBATALKAN"],
    "vonis": ["VONIS TEGAK", "SEUMUR 2021"],
    "sesudahnya": ["2002"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
