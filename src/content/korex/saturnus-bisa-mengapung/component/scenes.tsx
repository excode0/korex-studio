import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["0,687", " < 1,0 AIR"],
    "bab-2": ["HIDROGEN", "HELIUM"],
    "bab-3": ["±280 RB KM", "±10 M TEBAL"],
    "bab-4": ["ILUSTRASI", "HIPOTETIS"],
    "vonis": ["0,687", "CINCIN TIPIS"],
    "sesudahnya": ["2004–2017"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
