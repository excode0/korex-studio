import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["OKT 2002", "EMBANG ACAK"],
    "bab-2": ["10 TEWAS", "3 LUKA"],
    "bab-3": ["DITANGKAP", "MARYLAND"],
    "bab-4": ["2009", "EKSEKUSI"],
    "vonis": ["10 KORBAN", "2002"],
    "sesudahnya": ["2002"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
