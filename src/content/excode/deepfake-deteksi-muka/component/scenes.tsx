import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["2017", "REDDIT"],
    "bab-2": ["GAN", "DIFUSI"],
    "bab-3": ["PROBABILITAS", "ARTEFAK"],
    "bab-4": ["PROVENANCE", "CEK SUMBER"],
    "vonis": ["2017", "ARTEFAK"],
    "sesudahnya": ["LABEL"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
