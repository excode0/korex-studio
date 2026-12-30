import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["DRIFT KUARSA", "MELESET PELAN"],
    "bab-2": ["STRATA 1", "JAM ATOM"],
    "bab-3": ["4 CAP WAKTU", "ESTIMASI OFFSET"],
    "bab-4": ["TLS DAN LOG", "SEPAKAT WAKTU"],
    "vonis": ["STRATA", "OFFSET"],
    "sesudahnya": ["SINKRON TERUS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
