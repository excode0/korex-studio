import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["NAMA", "→ IP"],
    "bab-2": ["ROOT", "TLD", "OTORITATIF"],
    "bab-3": ["TTL", "QUERY TAMBAH CEPAT"],
    "bab-4": ["1983", "RFC 1034/1035"],
    "vonis": ["ROOT", "TLD", "OTORITATIF"],
    "sesudahnya": ["DoH", "DoT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
