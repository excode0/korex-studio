import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PEMANJAT", "EUKALIPTUS"],
    "bab-2": ["PUSARAN UNIK", "TIAP JARI"],
    "bab-3": ["MIRIP MIKROSKOP", "KONVERGEN"],
    "bab-4": ["TEORETIS", "BELUM KASUS NYATA"],
    "vonis": ["SIDIK JARI"],
    "sesudahnya": ["KOALA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
