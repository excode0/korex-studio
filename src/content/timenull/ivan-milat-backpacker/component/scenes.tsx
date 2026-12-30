import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1989–93", "BACKPACKER"],
    "bab-2": ["1993–94", "KUBURAN DITEMUKAN"],
    "bab-3": ["1994", "DITANGKAP"],
    "bab-4": ["2019", "WAFAT PENJARA"],
    "vonis": ["7 KORBAN", "SEUMUR HIDUP"],
    "sesudahnya": ["1989–93"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
