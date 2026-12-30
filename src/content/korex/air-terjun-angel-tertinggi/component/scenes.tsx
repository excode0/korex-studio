import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["979 M", "807 M TAK TERPUTUS"],
    "bab-2": ["KABUT", "JUMPA TANAH SEBAGIAN"],
    "bab-3": ["1933", "JIMMIE ANGEL"],
    "bab-4": ["TEPUI", "AYUÁN-TEPUI"],
    "vonis": ["979 M", "807 M"],
    "sesudahnya": ["CANAIMA"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
