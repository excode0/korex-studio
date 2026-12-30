import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["JAMBUL KUNING", "PARUH ORANYE"],
    "bab-2": ["LOMPAT BATU", "GESIT KECIL"],
    "bab-3": ["RIBUAN PASANG", "PULAU BERBATU"],
    "bab-4": ["ATLETIS DARAT", "PALING GESIT"],
    "vonis": ["ROCKHOPPER"],
    "sesudahnya": ["LOMPAT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
