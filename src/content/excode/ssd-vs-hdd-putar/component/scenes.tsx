import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["7200 RPM", "LENGAN MEKANIK"],
    "bab-2": ["NAND", "TANPA GERAK"],
    "bab-3": ["CEPAT", "MURAH MASSAL"],
    "bab-4": ["TAHAN GUNCANGAN", "JATUH AMAN"],
    "vonis": ["NAND", "5400–7200"],
    "sesudahnya": ["NVMe"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
