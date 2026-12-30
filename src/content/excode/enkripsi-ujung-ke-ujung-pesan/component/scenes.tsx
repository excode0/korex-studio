import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SERVER BUTA", "CIPHERTEXT SAJA"],
    "bab-2": ["NEGOSIASI KUNCI", "TANPA BERTEMU"],
    "bab-3": ["KUNCI PER PESAN", "FORWARD SECRECY"],
    "bab-4": ["UJUNG TERLEMAH", "BUKAN JIMAT"],
    "vonis": ["E2EE", "SIGNAL"],
    "sesudahnya": ["AMPLOP TERTUTUP"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
