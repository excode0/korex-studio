import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["CHIP ROM", "PERMANEN"],
    "bab-2": ["PIN EMAS", "TERHUBUNG LANGSUNG"],
    "bab-3": ["LANGSUNG BACA", "TANPA MUAT"],
    "bab-4": ["KOTOR PIN", "LAYAR BERKEDIP"],
    "vonis": ["CARTRIDGE"],
    "sesudahnya": ["PIN EMAS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
