import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Whitechapel", "Nichols"],
    "bab-2": ["Stride", "Eddowes"],
    "bab-3": ["Kelly", "berhenti"],
    "bab-4": ["137 tahun", "nol vonis"],
    "bab-5": ["belum terpecahkan", "jurnalis"],
    "vonis": ["Tidak ada vonis dalam 137 tahun."],
    "sesudahnya": ["Namanya tetap perempuan-perempuan itu."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
