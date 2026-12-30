import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["ANYCAST", "TERDEKAT"],
    "bab-2": ["1998", "AKAMAI"],
    "bab-3": ["CACHE TEPI", "ORIGIN TENANG"],
    "bab-4": ["CAHAYA", "GEOGRAFI"],
    "vonis": ["ANYCAST", "EDGE"],
    "sesudahnya": ["EDGE FUNC"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
