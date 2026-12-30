import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["464°C", "TERPANAS"],
    "bab-2": ["92 BAR", "MELELEHKAN TIMAH"],
    "bab-3": ["ASAM SULFAT", "MENGUAP"],
    "bab-4": ["ROTASI MUNDUR", "HARI > TAHUN"],
    "vonis": ["464°C", "92 BAR"],
    "sesudahnya": ["RADAR PENEMBUS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
