import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TARSUS", "CICIP LEWAT KAKI"],
    "bab-2": ["BETINA PEMILIH", "INANG SPESIFIK"],
    "bab-3": ["SENSITIF", "GULA DAN PAHIT"],
    "bab-4": ["KETUK", "PUTUSKAN"],
    "vonis": ["TARSUS", "INANG"],
    "sesudahnya": ["KEMORESEPTOR"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
