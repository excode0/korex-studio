import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["BARS HILANG", "DI LIFT"],
    "bab-2": ["FARADAY 1836", "MEDAN NOL"],
    "bab-3": ["BOCOR SEBAGIAN", "REPEATER DARURAT"],
    "bab-4": ["PELINDUNG PETIR", "PRINSIP SAMA"],
    "vonis": ["SANGKAR FARADAY"],
    "sesudahnya": ["BARS KEMBALI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
