import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1985", "HEMAT DAYA"],
    "bab-2": ["1978", "8086"],
    "bab-3": ["PONSEL", "EFISIENSI"],
    "bab-4": ["KABUR", "EKOSISTEM"],
    "vonis": ["RISC", "CISC"],
    "sesudahnya": ["2020"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
