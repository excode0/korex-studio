import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TELNET", "TERBUKA"],
    "bab-2": ["HOST KEY", "FINGERPRINT"],
    "bab-3": ["NEGOSIASI", "SIMETRIS"],
    "bab-4": ["RFC 4251", "2006"],
    "vonis": ["SSH-2", "RFC 4251"],
    "sesudahnya": ["KUNCI PUBLIK"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
