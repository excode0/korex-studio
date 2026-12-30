import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["23 MAR 2026", "78 JT"],
    "bab-2": ["MULTI-LANGKAH", "VISUAL"],
    "bab-3": ["IZIN", "KONFIRMASI"],
    "bab-4": ["GUI", "KENDALI BARU"],
    "vonis": ["23 MAR 2026", "KOMPUTER"],
    "sesudahnya": ["GUI AGENT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
