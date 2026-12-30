import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BALAS DENDAM", "BRASIL"],
    "bab-2": ["DI PENJARA", "PULUHAN LAGI"],
    "bab-3": ["2018", "BEBAS"],
    "bab-4": ["2023", "68 TAHUN"],
    "vonis": ["KLAIM VS VONIS"],
    "sesudahnya": ["2023"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
