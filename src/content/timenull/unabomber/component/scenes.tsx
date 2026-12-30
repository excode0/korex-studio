import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Northwestern", "UNABOM"],
    "bab-2": ["Scrutton", "target"],
    "bab-3": ["manifesto", "David"],
    "bab-4": ["Montana", "ditangkap"],
    "bab-5": ["mengaku bersalah", "tanpa parole"],
    "bab-6": ["2023", "bunuh diri"],
    "vonis": ["Seumur hidup tanpa parole."],
    "sesudahnya": ["Manifesto yang dibaca dunia."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
