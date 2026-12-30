import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["CACHE HIT", "SEGAR"],
    "bab-2": ["ETAG", "304"],
    "bab-3": ["MAX-AGE", "EXPIRES"],
    "bab-4": ["CDN", "TERDISTRIBUSI"],
    "vonis": ["ETAG", "304"],
    "sesudahnya": ["RFC 9111"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
