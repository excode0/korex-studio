import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["DENGUNG RENDAH", "BANYAK GURUN"],
    "bab-2": ["KERING SERAGAM", "LONGSOR SEREMPAK"],
    "bab-3": ["BADAIN JARAN", "TERKENAL"],
    "bab-4": ["DIPERDEBATKAN", "MEKANISME"],
    "vonis": ["SINGING SAND"],
    "sesudahnya": ["DENGUNG GURUN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
