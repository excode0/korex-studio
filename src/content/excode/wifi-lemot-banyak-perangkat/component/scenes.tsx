import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SATU BICARA", "LAINNYA MENUNGGU"],
    "bab-2": ["PULUHAN GADGET", "ANTREAN PANJANG"],
    "bab-3": ["TETANGGA BICARA", "SALURAN PENUH"],
    "bab-4": ["JAUH DIULANG", "DEKAT MENANG"],
    "vonis": ["MEDIUM BERSAMA"],
    "sesudahnya": ["BAGI GILIRAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
