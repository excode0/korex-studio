import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["East Area Rapist", "topeng ski"],
    "bab-2": ["balaclava", "13 tewas"],
    "bab-3": ["32 tahun", "dingin"],
    "bab-4": ["silsilah", "24 April 2018"],
    "bab-5": ["mengaku bersalah", "tanpa parole"],
    "vonis": ["11 seumur hidup tanpa parole."],
    "sesudahnya": ["DNA tidak lupa."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
