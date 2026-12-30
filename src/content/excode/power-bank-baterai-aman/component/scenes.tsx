import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PADAT ENERGI", "GENGGAMAN KECIL"],
    "bab-2": ["PELARIAN TERMAL", "API MUNGKIN"],
    "bab-3": ["PEMUTUS AMAN", "ARUS BERLEBIH"],
    "bab-4": ["BERHENTI PAKAI", "DAUR ULANG RESMI"],
    "vonis": ["LITHIUM AMAN"],
    "sesudahnya": ["RAWAT BATERAI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
