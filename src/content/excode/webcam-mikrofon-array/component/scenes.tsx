import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["MULTI MIKROFON", "DI BODI WEBCAM"],
    "bab-2": ["TUNDA JUMLAH", "FOKUS DEPAN"],
    "bab-3": ["TEKAN BISING", "ARAH LAIN MELEMAH"],
    "bab-4": ["JERNIH FOKUS", "RAPAT DARING"],
    "vonis": ["BEAMFORMING"],
    "sesudahnya": ["ARRAY"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
