import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PAPILA", "BERBEDA TIAP ORANG"],
    "bab-2": ["SCAN 3D", "STABIL"],
    "bab-3": ["TERLINDUNGI", "SULIT DIPALSU"],
    "bab-4": ["BELUM STANDAR", "MASIH RISET"],
    "vonis": ["UNIK", "RISET"],
    "sesudahnya": ["SCAN 3D"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
