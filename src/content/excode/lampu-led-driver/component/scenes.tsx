import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["RAPUH ARUS", "MUDAH TERBAKAR"],
    "bab-2": ["AC JADI DC", "KONSTAN PRESISI"],
    "bab-3": ["BUANG PANAS", "HEATSINK ALUMINIUM"],
    "bab-4": ["STABIL NYALA", "TANPA KEDEIP"],
    "vonis": ["KONSTAN"],
    "sesudahnya": ["DRIVER"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
