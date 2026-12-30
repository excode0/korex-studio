import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TERTUTUP PAGI", "CEPAT HANGAT"],
    "bab-2": ["82 DERAJAT", "LILIN MEMUAI"],
    "bab-3": ["ALIR RADIATOR", "DINGIN UDARA"],
    "bab-4": ["SEIMBANG TERUS", "IDEAL KERJA"],
    "vonis": ["TERMOSTAT"],
    "sesudahnya": ["82 DERAJAT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
