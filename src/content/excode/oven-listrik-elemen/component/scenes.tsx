import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["ATAS BAWAH", "ORANYE BERPENDAR"],
    "bab-2": ["INFRAMERAH LANGSUNG", "COKELAT PERMUKAAN"],
    "bab-3": ["KIPAS EDARe", "MERATA SEKALIGUS"],
    "bab-4": ["TERMOSTAT JAGA", "SUHU STABIL"],
    "vonis": ["OVEN"],
    "sesudahnya": ["ELEMEN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
