import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TANGKI ATAS", "TINGGI TEKANAN"],
    "bab-2": ["TEKAN TUAS", "ALIR GRAVITASI"],
    "bab-3": ["KOLOM TERUS", "TANPA MOTOR SUARA"],
    "bab-4": ["TANPA LISTRIK", "GRAVITASI SAJA"],
    "vonis": ["GRAVITASI"],
    "sesudahnya": ["TANGKI ATAS"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
