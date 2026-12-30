import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["SIMETRIS BOLAK", "TANPA ORIENTASI"],
    "bab-2": ["DATA VIDEO DAYA", "SATU KABEL"],
    "bab-3": ["CHIP KABEL", "NEGO AMAN"],
    "bab-4": ["DOCKING SATU", "MEJA RAPI"],
    "vonis": ["THUNDERBOLT"],
    "sesudahnya": ["USB-C"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
