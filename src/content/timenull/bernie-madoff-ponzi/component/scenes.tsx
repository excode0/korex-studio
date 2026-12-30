import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["11 Desember 2008", "Ponzi"],
    "bab-2": ["150 tahun", "mengaku bersalah"],
    "bab-3": ["Picard", "belasan miliar"],
    "bab-4": ["wafat 2021", "82 tahun"],
    "vonis": ["150 tahun. Skema terbesar sejarah."],
    "sesudahnya": ["Kepercayaan yang tidak kembali."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
