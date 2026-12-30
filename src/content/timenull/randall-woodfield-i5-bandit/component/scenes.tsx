import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1979–81", "KORIDOR I-5"],
    "bab-2": ["BUKTI MOBIL", "CAUGHFIELD"],
    "bab-3": ["1982", "1 VONIS"],
    "bab-4": ["44 DUGAAN", "1 VONIS"],
    "vonis": ["1 VONIS", "44 DUGAAN"],
    "sesudahnya": ["1979–82"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
