import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TANPA KABEL", "RADIO 2,4 GHZ"],
    "bab-2": ["DONGLE USB", "PENERJEMAH KURSOR"],
    "bab-3": ["MILIDETIK SAJA", "NYARIS TANPA JEDA"],
    "bab-4": ["PAANGAN EKSKLUSIF", "BISU TANPA DONGLE"],
    "vonis": ["DONGLE"],
    "sesudahnya": ["2,4 GHZ"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
