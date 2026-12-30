import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SA NODE", "ATRirum"],
    "bab-2": ["SA → AV", "TAHAN SINGKAT"],
    "bab-3": ["SIMPATIK = GAS", "VAGUS = REM"],
    "bab-4": ["TERISOLASI", "OTORITMIS"],
    "vonis": ["SA NODE", "OTORITMIS"],
    "sesudahnya": ["PACEMAKER"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
