import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["NONCE", "AWALAN NOL"],
    "bab-2": ["BLOK BARU", "IMBALAN"],
    "bab-3": ["±10 MENIT", "OTOMATIS"],
    "bab-4": ["HALVING", "21 JUTA"],
    "vonis": ["NONCE", "10 MENIT"],
    "sesudahnya": ["DEBAT"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
