import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["±3 METER", "70+ KG"],
    "bab-2": ["LIDAH BERCABANG", "BAU KILOMETERAN"],
    "bab-3": ["GIGITAN CEPAT", "STRATEGI HEMAT"],
    "bab-4": ["KELENJAR BISA", "BUKAN MITOS"],
    "vonis": ["TERBESAR", "BERACUN"],
    "sesudahnya": ["DILINDUNGI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
