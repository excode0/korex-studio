import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1990-AN", "HILANG"],
    "bab-2": ["2002", "PENGGELADAHAN"],
    "bab-3": ["2007", "26 TOTAL"],
    "bab-4": ["2024", "17 TAHUN"],
    "vonis": ["26 VONIS", "2007"],
    "sesudahnya": ["INKUIRI PUBLIK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
