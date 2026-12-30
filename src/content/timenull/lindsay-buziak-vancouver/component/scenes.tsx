import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2008", "SAANICH"],
    "bab-2": ["2008", "DITEMUKAN"],
    "bab-3": ["TEORI POLISI", "TANPA DAKWAAN"],
    "bab-4": ["BELUM TERPECAHKAN", "IMBALAN POLISI"],
    "vonis": ["TAK TERPECAHKAN", "2008"],
    "sesudahnya": ["2008"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
