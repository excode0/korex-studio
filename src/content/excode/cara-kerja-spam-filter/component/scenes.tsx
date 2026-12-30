import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BOBOT KATA", "KORPUS LABEL"],
    "bab-2": ["SPF", "DKIM", "DMARC"],
    "bab-3": ["TAUTAN", "LAMPIRAN"],
    "bab-4": ["LABEL PENGGUNA", "TERUPDATE"],
    "vonis": ["BAYES", "SPF DKIM"],
    "sesudahnya": ["TERLATIH"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
