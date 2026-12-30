import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["13 KORBAN", "1962–64"],
    "bab-2": ["MENGAKU", "TANPA ADILAN"],
    "bab-3": ["1973", "WALPOLE"],
    "bab-4": ["2013 DNA", "1 DARI 13"],
    "vonis": ["BELUM TERUNGKAP", "1/13 DNA"],
    "sesudahnya": ["TERBUKA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
