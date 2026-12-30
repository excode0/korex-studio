import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1989–97", "TOULOUSE"],
    "bab-2": ["1997", "DITANGKAP"],
    "bab-3": ["2003", "5 VONIS"],
    "bab-4": ["PROSEDURAL", "SKANDAL PENYIDIKAN"],
    "vonis": ["5 VONIS", "2003"],
    "sesudahnya": ["2003"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
