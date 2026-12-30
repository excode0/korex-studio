import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TITIK CAHAYA", "JARAK JAUH"],
    "bab-2": ["KANTONG UDARA", "MEMBELOK"],
    "bab-3": ["PLANET", "STABIL"],
    "bab-4": ["BATAS ATMOSFER", "GUNUNG TINGGI"],
    "vonis": ["SINTILASI"],
    "sesudahnya": ["DIBELOK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
