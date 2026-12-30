import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1992–99", "KOLOMBIA"],
    "bab-2": ["1999", "MELARIKAN DIRI"],
    "bab-3": ["138 DAKWAAN", "2000"],
    "bab-4": ["2023", "KOLOMBIA"],
    "vonis": ["138 DAKWAAN", "2000"],
    "sesudahnya": ["REFORMASI ANAK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
