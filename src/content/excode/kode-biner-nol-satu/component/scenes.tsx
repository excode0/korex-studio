import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["0", "1"],
    "bab-2": ["1948", "BOOLEAN"],
    "bab-3": ["BYTE", "ASCII 1963"],
    "bab-4": ["UNIVERSAL", "DITAMPILKAN KEMBALI"],
    "vonis": ["1948", "01000001"],
    "sesudahnya": ["UTF-8"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
