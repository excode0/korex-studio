import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BUNYI HANTU", "TANPA SUMBER"],
    "bab-2": ["SEL RAMBUT", "RUSAK BISING"],
    "bab-3": ["GAIN NAIK", "BUNYI HANTU"],
    "bab-4": ["HABITUASI", "LINDUNGI TELINGA"],
    "vonis": ["TINNITUS"],
    "sesudahnya": ["CEGAH BISING"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
