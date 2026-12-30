import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TARIK DAUN", "TEPI BERTEMU"],
    "bab-2": ["LARVA DIPERAS", "JAHIT SUTRA"],
    "bab-3": ["SARANG DAUN", "KOTA KANOPi"],
    "bab-4": ["RATUSAN RIBU", "KERAJAAN KANOPI"],
    "vonis": ["JAHIT DAUN"],
    "sesudahnya": ["OECOPHYLLA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
