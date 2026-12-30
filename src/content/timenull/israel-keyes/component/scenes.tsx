import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["PERLENGKAPAN TERKUBUR", "BERTAHUN"],
    "bab-2": ["8 DIAKUI", "LINTAS NEGARA"],
    "bab-3": ["2012", "DITANGKAP"],
    "bab-4": ["2012", "SEBELUM ADIL"],
    "vonis": ["8 KORBAN", "2012"],
    "sesudahnya": ["VERIFIKASI FBI"]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
