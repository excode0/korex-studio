import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["RANTAI LINGKAR", "GIGI MIRING"],
    "bab-2": ["SPROKET PUTAR", "RANTAI CEPAT"],
    "bab-3": ["SERPIHAN KELUAR", "ALUR DALAM"],
    "bab-4": ["KICKBACK BAHAYA", "PELINDUNG WAJIB"],
    "vonis": ["CHAINSAW"],
    "sesudahnya": ["RANTAI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
