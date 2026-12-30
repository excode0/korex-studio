import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BELASAN RIBU", "RPM PISAU"],
    "bab-2": ["VORTEX TARIK", "TURUN BERULANG"],
    "bab-3": ["LEMPAR RADIAL", "TARIK KEMBALI"],
    "bab-4": ["HALUS MERATA", "SIAP TUANG"],
    "vonis": ["VORTEX"],
    "sesudahnya": ["PISAU"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
