import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1426 F ST", "1980-AN"],
    "bab-2": ["1988", "9 KUBURAN"],
    "bab-3": ["1988", "DITANGKAP"],
    "bab-4": ["1993", "SEUMUR HIDUP"],
    "vonis": ["9 KORBAN", "SEUMUR HIDUP"],
    "sesudahnya": ["PENGAWASAN KOS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
