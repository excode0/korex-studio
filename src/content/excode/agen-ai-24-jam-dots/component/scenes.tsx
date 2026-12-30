import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["24/7", "CLOUD SENDIRI"],
    "bab-2": ["4000+", "PLUGIN"],
    "bab-3": ["LAPORAN", "OTOMATIS"],
    "bab-4": ["IZIN", "PENGAWASAN"],
    "vonis": ["24/7", "4000+"],
    "sesudahnya": ["BELAJAR PREFERENSI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
