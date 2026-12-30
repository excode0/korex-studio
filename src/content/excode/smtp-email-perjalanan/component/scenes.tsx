import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SERVER KE SERVER", "HEADER"],
    "bab-2": ["MX RECORD", "DNS"],
    "bab-3": ["IMAP", "POP3"],
    "bab-4": ["1982", "RFC 5321"],
    "vonis": ["MX", "1982"],
    "sesudahnya": ["587"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
