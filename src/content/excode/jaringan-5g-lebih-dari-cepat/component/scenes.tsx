import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["eMBB", "URLLC", "mMTC"],
    "bab-2": ["BEAMFORMING", "MASSIVE MIMO"],
    "bab-3": ["SUB-6", "MMWAVE"],
    "bab-4": ["URLLC", "MILIDETIK"],
    "vonis": ["2018", "3GPP"],
    "sesudahnya": ["6G RISUAL"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
