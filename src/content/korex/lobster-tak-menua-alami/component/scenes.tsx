import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["TUMBUH TERUS", "SEUMUR HIDUP"],
    "bab-2": ["TELOMERASE AKTIF", "SEUMUR HIDUP"],
    "bab-3": ["MOLT MEMATIKAN", "RENTAN LUNAK"],
    "bab-4": ["100 TAHUN", "NEGLIGIBLE"],
    "vonis": ["NEGLIGIBLE"],
    "sesudahnya": ["TELOMERASE"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
