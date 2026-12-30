import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["AWAL 1980AN", "SAN ANTONIO"],
    "bab-2": ["1981", "CHELSEA TEWAS"],
    "bab-3": ["1984", "VONIS CHELSEA"],
    "bab-4": ["DUGAAN PULUHAN", "1 VONIS"],
    "vonis": ["1 VONIS", "SEUMUR HIDUP"],
    "sesudahnya": ["1981"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
