import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["ACHOO", "CAHAYA TERANG"],
    "bab-2": ["±1/3", "POPULASI"],
    "bab-3": ["MENURUN", "KELUARGA"],
    "bab-4": ["PARASIMPATIS", "DUGAAN KUAT"],
    "vonis": ["±1/3", "ACHOO"],
    "sesudahnya": ["REFLEKS BAWAAN"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
