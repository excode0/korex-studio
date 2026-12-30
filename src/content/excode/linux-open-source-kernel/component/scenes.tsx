import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["25 AGU 1991", "TORVALDS"],
    "bab-2": ["GPL", "TERBUKA"],
    "bab-3": ["KERNEL", "DISTRO"],
    "bab-4": ["SUPERKOMPUTER", "± SEMUA SERVER"],
    "vonis": ["1991", "GPL"],
    "sesudahnya": ["GLOBAL"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
