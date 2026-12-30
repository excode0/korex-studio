import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["LO", "CRASH"],
    "bab-2": ["4 NODE", "IMP"],
    "bab-3": ["PAKET", "BUKAN SIRKUIT"],
    "bab-4": ["TCP/IP", "JADI INTERNET"],
    "vonis": ["1969", "PAKET"],
    "sesudahnya": ["1990 DITUTUP"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
