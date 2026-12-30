import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PITCH", "ROLL"],
    "bab-2": ["THRUST", "YAW"],
    "bab-3": ["IMU", "PID"],
    "bab-4": ["TIDAK STABIL ALAMIAH", "AKTIF"],
    "vonis": ["PID", "QUADCOPTER"],
    "sesudahnya": ["SURVEI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
