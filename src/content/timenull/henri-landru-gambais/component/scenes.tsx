import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["IKLAN DUDA", "MASA PERANG"],
    "bab-2": ["11 HILANG", "POLA IKLAN"],
    "bab-3": ["1919", "DITANGKAP"],
    "bab-4": ["1922", "GUILLOTINE"],
    "vonis": ["11 KORBAN", "EKSEKUSI"],
    "sesudahnya": ["1915–22"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
