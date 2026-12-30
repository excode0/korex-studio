import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["JANJI PELARIAN", "PARIS PERANG"],
    "bab-2": ["1944", "DITEMUKAN"],
    "bab-3": ["1946", "26 VONIS"],
    "bab-4": ["1946", "GUILLOTINE"],
    "vonis": ["26 KORBAN", "EKSEKUSI"],
    "sesudahnya": ["1942–46"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
