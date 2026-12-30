import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BANYAK DINASTI", "JARINGAN"],
    "bab-2": ["21.196 KM", "SURVEI 2012"],
    "bab-3": ["DIBANTAH", "TAK TERLIHAT"],
    "bab-4": ["PRESERVASI", "EROSI"],
    "vonis": ["21.196 KM", "UNESCO"],
    "sesudahnya": ["1987"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
