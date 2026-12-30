import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["LETAK SAJA", "TANPA COLOK"],
    "bab-2": ["INDUKSI MEDAN", "TANPA KONTAK"],
    "bab-3": ["PAJAK PANAS", "LEBIH LAMBAT"],
    "bab-4": ["NEGO WATT", "POSISI PENTING"],
    "vonis": ["QI"],
    "sesudahnya": ["INDUKSI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
