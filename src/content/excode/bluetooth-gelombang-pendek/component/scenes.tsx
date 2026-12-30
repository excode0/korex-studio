import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["1.600 HOP/DETIK", "79 KANAL"],
    "bab-2": ["1998 SIG", "HARALD"],
    "bab-3": ["BLE 2010", "HEMAT DAYA"],
    "bab-4": ["PULUHAN METER", "PRIVASI"],
    "vonis": ["1998", "2,4 GHz"],
    "sesudahnya": ["MESH"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
