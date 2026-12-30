import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TLS", "TERENKRIPSI"],
    "bab-2": ["SERTIFIKAT", "VALIDASI CA"],
    "bab-3": ["PORT 80", "TEKS TERBUKA"],
    "bab-4": ["PORT 443", "DEFAULT WEB"],
    "vonis": ["TLS", "443"],
    "sesudahnya": ["TLS 1.3"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
