import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["IMAGE", "LINGKUNGAN IKUT"],
    "bab-2": ["2013", "OPEN SOURCE"],
    "bab-3": ["NAMESPACE", "CGROUPS"],
    "bab-4": ["LAYERS", "TERBAGI"],
    "vonis": ["2013", "IMAGE"],
    "sesudahnya": ["OCI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
