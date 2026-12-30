import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Salt Lake City", "14 tahun"],
    "bab-2": ["poster", "sketsa"],
    "bab-3": ["Americas Most Wanted", "280 hari"],
    "bab-4": ["seumur hidup", "bersaksi"],
    "bab-5": ["yayasan", "My Story"],
    "vonis": ["Mitchell seumur hidup federal."],
    "sesudahnya": ["9 bulan, seumur advokasi."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
