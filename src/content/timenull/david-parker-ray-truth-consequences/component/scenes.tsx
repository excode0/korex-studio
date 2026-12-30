import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TOY BOX", "GURUN NM"],
    "bab-2": ["1999", "MELARIKAN DIRI"],
    "bab-3": ["DAKWAAN", "BELUM TUNTAS"],
    "bab-4": ["2002", "62 TAHUN"],
    "vonis": ["TANPA VONIS LENGKAP"],
    "sesudahnya": ["1999"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
