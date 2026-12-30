import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["35 TAHUN", "LINTAS NEGARA"],
    "bab-2": ["2018", "3 VONIS"],
    "bab-3": ["93 KORBAN", "SKETSA INGATAN"],
    "bab-4": ["2020", "93"],
    "vonis": ["93 KORBAN", "FBI"],
    "sesudahnya": ["93 TERVERIFIKASI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
