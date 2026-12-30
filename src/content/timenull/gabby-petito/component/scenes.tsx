import type { ContentKit } from "../../../component-types";
import { SvgAnimation } from "./svg-animation";
import { Narasi } from "./narasi";
import { Footage } from "./footage";

const KEY_POINTS: Record<string, string[]> = {
    "bab-1": ["Moab", "bodycam"],
    "bab-2": ["27 Agustus", "Florida"],
    "bab-3": ["Teton", "pembunuhan"],
    "bab-4": ["bunuh diri", "notebook"],
    "bab-5": ["Gabby Petito Act", "yayasan"],
    "vonis": ["FBI: Laundrie pelakunya. Tanpa vonis."],
    "sesudahnya": ["Untuk Gabby yang menangis di Moab."]
};

export const CASE_KIT: ContentKit = {
  Diagram: SvgAnimation,
  Narasi,
  Footage,
  keyPoints: KEY_POINTS,
};
