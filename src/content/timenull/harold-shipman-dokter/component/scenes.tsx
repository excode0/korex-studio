import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["HYDE", "PASIEN LANSIA"],
    "bab-2": ["1998", "DITANGKAP"],
    "bab-3": ["2000", "15 VONIS"],
    "bab-4": ["215+", "2004"],
    "vonis": ["15 VONIS", "215+"],
    "sesudahnya": ["REFORMASI MEDIS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
