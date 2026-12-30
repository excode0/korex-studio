import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1986–91", "10 KORBAN"],
    "bab-2": ["1994", "WAFAT PENJARA"],
    "bab-3": ["2019", "DNA COCOK"],
    "bab-4": ["TAK DIADILI", "TERSANGKA DNA"],
    "vonis": ["DNA 2019", "TAK DIADILI"],
    "sesudahnya": ["1986–2019"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
